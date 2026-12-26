import { ShoppingCart } from 'lucide-react';
import { FLAVORS, formatCurrency, formatPackLabel, getSavingsPercent } from '../data/flavors';
import type { Flavor, FlavorId, PackSize } from '../types/store';
import { Can3DCanvas } from './Can3DCanvas';

interface HeroStageProps {
  activeFlavor: Flavor;
  activePack: PackSize;
  onSelectFlavor: (id: FlavorId) => void;
  onSelectPack: (pack: PackSize) => void;
  onAddToCart: (flavorId: FlavorId, pack: PackSize) => void;
}

const PACK_OPTIONS: { size: PackSize; label: string }[] = [
  { size: 1, label: '1-Can' },
  { size: 4, label: '4-Pack' },
  { size: 24, label: '24-Pack Case' },
];

export function HeroStage({
  activeFlavor,
  activePack,
  onSelectFlavor,
  onSelectPack,
  onAddToCart,
}: HeroStageProps) {
  const price = activeFlavor.prices[activePack];
  const unitPrice = price / activePack;
  const savingsPct = getSavingsPercent(activeFlavor, activePack);

  const savingsCopy =
    activePack === 24
      ? `Save ${savingsPct}% per can vs. single retail`
      : activePack === 4
      ? `Save ${savingsPct}% with the 4-pack bundle`
      : 'Single 16 fl oz chilled can';

  return (
    <section className="border-b border-outline-variant bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Flavor Details, Pack Size Price Switcher & CTA */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="px-2.5 py-1 rounded-[2px] text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: activeFlavor.hexAccent,
                color: activeFlavor.hexOnAccent,
              }}
            >
              {activeFlavor.badge}
            </span>
            <span className="font-mono text-xs text-on-surface-variant tabular-nums">
              {activeFlavor.calories} · {activeFlavor.sugar} · {activeFlavor.caffeine}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] font-bold uppercase tracking-tight text-on-surface text-balance">
              {activeFlavor.name}
            </h1>
            <p className="text-base leading-relaxed text-on-surface-variant max-w-prose">
              {activeFlavor.desc}
            </p>
          </div>

          {/* Interactive Flavor Color Swatches */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Select Flavor Color
            </span>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Flavor selector">
              {FLAVORS.map((f) => {
                const isActive = f.id === activeFlavor.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectFlavor(f.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'border border-transparent'
                        : 'bg-surface-container text-on-surface border border-outline-variant hover:border-primary'
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: f.hexAccent, color: f.hexOnAccent }
                        : undefined
                    }
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: isActive ? f.hexOnAccent : f.hexAccent,
                      }}
                      aria-hidden="true"
                    />
                    <span>{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Pack-Size Pricing Card */}
          <div
            className="bg-surface-container border-2 rounded-md p-6 flex flex-col gap-5 transition-colors duration-150"
            style={{ borderColor: activeFlavor.hexAccent }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Choose Pack Size
                </span>
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pack size selector">
                  {PACK_OPTIONS.map((opt) => {
                    const isSelected = opt.size === activePack;
                    return (
                      <button
                        key={opt.size}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectPack(opt.size)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isSelected
                            ? 'border border-transparent'
                            : 'bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary'
                        }`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: activeFlavor.hexAccent,
                                color: activeFlavor.hexOnAccent,
                              }
                            : undefined
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-baseline gap-2.5">
                <span
                  className="font-mono text-2xl font-bold tabular-nums"
                  style={{ color: activeFlavor.hexAccent }}
                >
                  {formatCurrency(price)}
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  ({formatCurrency(unitPrice)} / can)
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
              <span className="text-sm text-on-surface-variant">{savingsCopy}</span>
              <button
                type="button"
                onClick={() => onAddToCart(activeFlavor.id, activePack)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-sm font-semibold uppercase tracking-wider transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{
                  backgroundColor: activeFlavor.hexAccent,
                  color: activeFlavor.hexOnAccent,
                }}
              >
                <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Add {formatPackLabel(activePack)} to Cart</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D 360° Can Showcase */}
        <div className="lg:col-span-5">
          <Can3DCanvas flavor={activeFlavor} />
        </div>
      </div>
    </section>
  );
}
