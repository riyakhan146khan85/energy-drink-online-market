import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Rotate3d } from 'lucide-react';
import type { Flavor } from '../types/store';

interface Can3DCanvasProps {
  flavor: Flavor;
}

function buildCanTexture(tex: HTMLCanvasElement, f: Flavor) {
  const ctx = tex.getContext('2d');
  if (!ctx) return;

  const W = tex.width;
  const H = tex.height;
  const isLightBody = f.id === 'ultra';

  ctx.clearRect(0, 0, W, H);

  // Base metallic wrap
  const bg = ctx.createLinearGradient(0, 0, W, H);
  if (isLightBody) {
    bg.addColorStop(0, '#D8E0E8');
    bg.addColorStop(0.5, '#F1F5F9');
    bg.addColorStop(1, '#CBD5E1');
  } else {
    bg.addColorStop(0, f.hexBody);
    bg.addColorStop(0.5, '#191C19');
    bg.addColorStop(1, f.hexBody);
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle diagonal carbon ribs
  ctx.strokeStyle = isLightBody ? 'rgba(17,20,17,0.045)' : 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 4;
  for (let x = -H; x < W + H; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + H * 0.5, H);
    ctx.stroke();
  }

  // Top & bottom accent bands
  ctx.fillStyle = f.hexAccent;
  ctx.fillRect(0, 0, W, 14);
  ctx.fillRect(0, H - 14, W, 14);

  // Subtle dark trim under top/bottom band for ultra light can
  if (isLightBody) {
    ctx.fillStyle = '#64748B';
    ctx.fillRect(0, 14, W, 3);
    ctx.fillRect(0, H - 17, W, 3);
  }

  // FRONT FACE (centered at x = 256)
  const fx = 256;
  ctx.save();
  ctx.fillStyle = isLightBody ? '#0F172A' : f.hexAccent;
  [-34, 0, 34].forEach((ox, idx) => {
    ctx.beginPath();
    ctx.moveTo(fx + ox - 10, 92 + idx * 4);
    ctx.lineTo(fx + ox + 10, 86 + idx * 4);
    ctx.lineTo(fx + ox + 4, 245 - idx * 5);
    ctx.lineTo(fx + ox - 8, 250 - idx * 5);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();

  // Brand & flavor title on front
  ctx.fillStyle = isLightBody ? '#111411' : '#FFFFFF';
  ctx.font = '700 44px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MONSTER', fx, 310);

  ctx.fillStyle = isLightBody ? '#334155' : f.hexAccent;
  ctx.font = '700 24px "Chakra Petch", sans-serif';
  const displayFlavor = f.name.length > 15 ? f.name.replace('Ultra ', '') : f.name;
  ctx.fillText(displayFlavor.toUpperCase(), fx, 350);

  ctx.fillStyle = isLightBody ? '#475569' : '#C2CAAF';
  ctx.font = '700 17px "Space Mono", monospace';
  ctx.fillText('ENERGY · 16 FL OZ', fx, 388);

  // Price stamp on lower wrap
  ctx.fillStyle = isLightBody ? '#111411' : f.hexAccent;
  ctx.fillRect(fx - 78, 418, 156, 38);
  ctx.fillStyle = isLightBody ? '#F8FAFC' : f.hexOnAccent;
  ctx.font = '700 19px "Space Mono", monospace';
  ctx.fillText(`$${f.prices[1].toFixed(2)} / CAN`, fx, 444);

  // BACK FACE (centered at x = 768)
  const bx = 768;
  ctx.fillStyle = 'rgba(12, 15, 12, 0.92)';
  ctx.fillRect(bx - 130, 68, 260, 350);
  ctx.strokeStyle = isLightBody ? '#64748B' : f.hexAccent;
  ctx.lineWidth = 3;
  ctx.strokeRect(bx - 130, 68, 260, 350);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.font = '700 24px "Chakra Petch", sans-serif';
  ctx.fillText('NUTRITION FACTS', bx - 110, 110);

  ctx.fillStyle = isLightBody ? '#CBD5E1' : f.hexAccent;
  ctx.fillRect(bx - 110, 124, 220, 4);

  ctx.fillStyle = '#E1E3DE';
  ctx.font = '400 17px "Space Mono", monospace';
  ctx.fillText('SERVING: 1 CAN (16 OZ)', bx - 110, 158);
  ctx.fillText(`CALORIES: ${f.calories.replace(' CAL', '')}`, bx - 110, 194);
  ctx.fillText(`SUGARS: ${f.sugar.replace(' SUGAR', '')}`, bx - 110, 230);
  ctx.fillText(`CAFFEINE: ${f.caffeine.replace(' CAFFEINE', '')}`, bx - 110, 266);
  ctx.fillText('TAURINE + B-VITAMINS', bx - 110, 302);

  // Barcode on back
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(bx - 90, 332, 180, 56);
  ctx.fillStyle = '#111411';
  for (let i = 0; i < 36; i++) {
    const bw = i % 3 === 0 ? 4 : i % 5 === 0 ? 1.5 : 2.5;
    ctx.fillRect(bx - 80 + i * 4.5, 340, bw, 40);
  }

  // Side vertical tagline (x = 512)
  ctx.save();
  ctx.translate(512, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = isLightBody ? '#0F172A' : f.hexAccent;
  ctx.textAlign = 'center';
  ctx.font = '700 22px "Chakra Petch", sans-serif';
  ctx.fillText('UNLEASH THE BEAST', 0, 8);
  ctx.restore();

  // Opposite seam accent text (x = 0 / 1024)
  ctx.save();
  ctx.translate(16, 256);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = isLightBody ? '#475569' : '#8C947B';
  ctx.textAlign = 'center';
  ctx.font = '700 14px "Space Mono", monospace';
  ctx.fillText(f.sku, 0, 4);
  ctx.restore();
}

export function Can3DCanvas({ flavor }: Can3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textureRef = useRef<HTMLCanvasElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const stateRef = useRef({
    angle: 0.35,
    velocity: 0.012,
    autoSpin: true,
    dragging: false,
    lastX: 0,
    flavor,
  });

  const [autoSpin, setAutoSpin] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  // Sync flavor changes to canvas texture
  useEffect(() => {
    stateRef.current.flavor = flavor;
    if (textureRef.current) {
      buildCanTexture(textureRef.current, flavor);
    }
  }, [flavor]);

  // Sync autoSpin toggle
  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  // Main render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const LOGICAL_W = 380;
    const LOGICAL_H = 480;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const tex = document.createElement('canvas');
    tex.width = 1024;
    tex.height = 512;
    textureRef.current = tex;
    buildCanTexture(tex, stateRef.current.flavor);

    let fontsActive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (fontsActive && textureRef.current) {
          buildCanTexture(textureRef.current, stateRef.current.flavor);
        }
      });
    }

    let rafId = 0;

    function drawFrame() {
      if (!ctx || !textureRef.current) return;
      const f = stateRef.current.flavor;
      const angle = stateRef.current.angle;
      const W = LOGICAL_W;
      const H = LOGICAL_H;

      ctx.clearRect(0, 0, W, H);

      // Studio radial glow in flavor color
      const glow = ctx.createRadialGradient(W / 2, H / 2, 24, W / 2, H / 2, 210);
      glow.addColorStop(0, `${f.hexAccent}40`);
      glow.addColorStop(0.55, `${f.hexAccent}14`);
      glow.addColorStop(1, 'rgba(12,15,12,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Ground shadow
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.beginPath();
      ctx.ellipse(W / 2, H - 36, 98, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      const cx = W / 2;
      const bodyTop = 98;
      const bodyH = 310;
      const radius = 88;
      const curve = 14;

      // Draw cylindrical body via 96 vertical slices
      const slices = 96;
      for (let i = 0; i < slices; i++) {
        const t0 = -Math.PI / 2 + (i / slices) * Math.PI;
        const t1 = -Math.PI / 2 + ((i + 1) / slices) * Math.PI;
        const x0 = cx + Math.sin(t0) * radius;
        const x1 = cx + Math.sin(t1) * radius;
        const w = Math.max(1.5, x1 - x0 + 0.6);

        const u = ((((t0 + angle) / (Math.PI * 2)) % 1) + 1) % 1;
        const sx = u * tex.width;
        const sw = Math.max(2, tex.width / (slices * 2));

        const yOffset = Math.cos((t0 + t1) / 2) * curve;
        ctx.drawImage(tex, sx, 0, sw, tex.height, x0, bodyTop + yOffset, w, bodyH);

        // Cylindrical shading + specular highlight
        const normX = Math.sin((t0 + t1) / 2);
        const shade = Math.max(0, -normX * 0.45 + (1 - Math.cos((t0 + t1) / 2)) * 0.25);
        if (shade > 0) {
          ctx.fillStyle = `rgba(0,0,0,${shade.toFixed(3)})`;
          ctx.fillRect(x0, bodyTop + yOffset, w, bodyH);
        }
        const spec = Math.exp(-Math.pow((normX + 0.35) * 4.5, 2)) * 0.32;
        if (spec > 0.02) {
          ctx.fillStyle = `rgba(255,255,255,${spec.toFixed(3)})`;
          ctx.fillRect(x0, bodyTop + yOffset, w, bodyH);
        }
      }

      // Metallic aluminum shoulder + rim
      const neckGrad = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
      neckGrad.addColorStop(0, '#64748B');
      neckGrad.addColorStop(0.32, '#F1F5F9');
      neckGrad.addColorStop(0.65, '#94A3B8');
      neckGrad.addColorStop(1, '#475569');

      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.moveTo(cx - radius, bodyTop);
      ctx.quadraticCurveTo(cx, bodyTop + curve, cx + radius, bodyTop);
      ctx.lineTo(cx + radius * 0.86, bodyTop - 26);
      ctx.quadraticCurveTo(cx, bodyTop - 16, cx - radius * 0.86, bodyTop - 26);
      ctx.closePath();
      ctx.fill();

      // Top lid ellipse
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.ellipse(cx, bodyTop - 26, radius * 0.86, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner recessed lid + rotating 3D pull-tab
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.ellipse(cx, bodyTop - 26, radius * 0.72, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      const tabX = cx + Math.sin(angle) * 26;
      const tabY = bodyTop - 26 + Math.cos(angle) * 4;
      ctx.fillStyle = f.id === 'og' ? '#95D600' : '#E2E8F0';
      ctx.beginPath();
      ctx.ellipse(tabX, tabY, 14, 5, angle * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Bottom aluminum base
      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.moveTo(cx - radius, bodyTop + bodyH);
      ctx.quadraticCurveTo(cx, bodyTop + bodyH + curve, cx + radius, bodyTop + bodyH);
      ctx.lineTo(cx + radius * 0.84, bodyTop + bodyH + 18);
      ctx.quadraticCurveTo(cx, bodyTop + bodyH + 28, cx - radius * 0.84, bodyTop + bodyH + 18);
      ctx.closePath();
      ctx.fill();

      const deg = Math.round(((((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) * 180) / Math.PI);
      if (readoutRef.current) {
        readoutRef.current.textContent = `${deg}°`;
      }
    }

    function tick() {
      const s = stateRef.current;
      if (!s.dragging) {
        if (s.autoSpin) {
          s.angle += 0.014;
        } else if (Math.abs(s.velocity) > 0.0004) {
          s.angle += s.velocity;
          s.velocity *= 0.94;
        }
      }
      drawFrame();
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      fontsActive = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.velocity = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    stateRef.current.lastX = e.clientX;
    const v = dx * 0.014;
    stateRef.current.velocity = v;
    stateRef.current.angle += v;
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stateRef.current.angle -= 0.25;
      setAutoSpin(false);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stateRef.current.angle += 0.25;
      setAutoSpin(false);
    } else if (e.key === ' ') {
      e.preventDefault();
      setAutoSpin((prev) => !prev);
    }
  };

  return (
    <div className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col items-center justify-center">
      <div
        className="w-full h-1.5 rounded-[2px] mb-4 transition-colors duration-150"
        style={{ backgroundColor: flavor.hexAccent }}
      />

      <div className="w-full max-w-sm aspect-[3/4] rounded-md overflow-hidden bg-surface-container-lowest relative flex items-center justify-center select-none">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={`Interactive 3D rotating ${flavor.name} 16 oz can. Drag or use arrow keys to spin.`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="w-full h-full cursor-grab active:cursor-grabbing touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />

        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-surface-container/90 border border-outline-variant">
          <Rotate3d className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
          <span
            ref={readoutRef}
            className="font-mono text-xs text-on-surface tabular-nums min-w-[2.5ch] text-right"
          >
            20°
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAutoSpin((prev) => !prev)}
          aria-label={autoSpin ? 'Pause 360 rotation' : 'Resume 360 rotation'}
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-surface-container/90 border border-outline-variant text-on-surface hover:border-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {autoSpin ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span className="text-xs font-semibold uppercase tracking-wide">
            {autoSpin ? 'Auto' : 'Paused'}
          </span>
        </button>

        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-surface-container/90 border border-outline-variant">
          <span className="text-xs font-medium text-on-surface-variant whitespace-nowrap">
            Drag to spin 360°
          </span>
        </div>
      </div>

      <div className="w-full flex items-center justify-between pt-4 mt-4 border-t border-outline-variant gap-4">
        <span className="font-mono text-xs text-on-surface-variant">SKU: {flavor.sku}</span>
        <span
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: flavor.hexAccent }}
        >
          {flavor.colorName}
        </span>
      </div>
    </div>
  );
}
