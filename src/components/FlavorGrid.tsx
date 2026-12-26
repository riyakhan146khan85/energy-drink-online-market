import { useState } from 'react';
import { Package, Plus } from 'lucide-react';
import { FLAVORS, formatCurrency } from '../data/flavors';
import type { Flavor, FlavorId, LineupFilter, PackSize } from '../types/store';

interface FlavorGridProps {
  activeFlavorId: FlavorId;
  activeFilter: LineupFilter;
  onFilterChange: (filter: LineupFilter) => void;
  onSpotlight: (id: FlavorId) => void;
  onQuickAdd: (id: FlavorId, pack: PackSize) => void;
}

const FILTER_OPTIONS: { value: LineupFilter; label: string }[] = [
  { value: 'all', label: `All (${FLAVORS.length})` },
  { value: 'Classic', label: 'Classics' },
  { value: 'Ultra', label: 'Ultra Zero' },
  { value: 'Juice', label: 'Juice & Punch' },
];

function FlavorImage({ flavor }: { flavor: Flavor }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${flavor.hexAccent}28, #0c0f0c 72%)`,
        }}
      >
        <Package className="w-10 h-10" style={{ color: flavor.hexAccent }} aria-hidden="true" />
        <span className="font-headline text-base font-bold uppercase tracking-wide text-on-surface">
          {flavor.name}
        </span>
        <span className="font-mono text-xs text-on-surface-variant">{flavor.sku}</span>
      </div>
    );
  }

  return (
    <img
      src={flavor.img}
      alt={`Monster Energy ${flavor.name} 16 oz can`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function FlavorGrid({
  activeFlavorId,
  activeFilter,
  onFilterChange,
  onSpotlight,
  onQuickAdd,
}: FlavorGridProps) {
  const filteredFlavors =
    activeFilter === 'all' ? FLAVORS : FLAVORS.filter((f) => f.lineup === activeFilter);

  return (
    <section id="flavors" className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-6 scroll-mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline text-3xl font-bold uppercase tracking-tight text-on-surface">
            Shop All Flavors &amp; Colors
          </h2>
          <p className="text-sm text-on-surface-variant">
            Each flavor carries its own signature color and transparent 1-can, 4-pack, and 24-pack pricing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by lineup">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = opt.value === activeFilter;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(opt.value)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-primary text-on-primary border border-transparent'
                    : 'bg-surface-container text-on-surface border border-outline-variant hover:border-primary'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {filteredFlavors.map((f) => {
          const isSelected = f.id === activeFlavorId;
          return (
            <article
              key={f.id}
              className={`group h-full bg-surface-container rounded-md p-4 flex flex-col justify-between gap-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 ${
                isSelected ? 'border-2' : 'border border-outline-variant'
              }`}
              style={isSelected ? { borderColor: f.hexAccent } : undefined}
            >
              <div className="flex flex-col gap-4">
                <div
                  className="w-full h-1 rounded-[2px]"
                  style={{ backgroundColor: f.hexAccent }}
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-headline text-xl font-semibold text-on-surface truncate">
                      {f.name}
                    </h3>
                    <p className="text-sm text-on-surface-variant">
                      {f.lineup} · {f.sugar}
                    </p>
                  </div>
                  <span
                    className="font-mono text-xl font-bold tabular-nums shrink-0"
                    style={{ color: f.hexAccent }}
                  >
                    {formatCurrency(f.prices[1])}
                  </span>
                </div>

                <div className="w-full aspect-[4/3] rounded-md overflow-hidden bg-surface-container-lowest">
                  <FlavorImage flavor={f} />
                </div>

                <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-3 rounded border border-outline-variant">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-on-surface-variant">1-Can</span>
                    <span className="font-mono text-xs text-on-surface tabular-nums">
                      {formatCurrency(f.prices[1])}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-on-surface-variant">4-Pack</span>
                    <span className="font-mono text-xs text-on-surface tabular-nums">
                      {formatCurrency(f.prices[4])}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-on-surface-variant">24-Pack</span>
                    <span
                      className="font-mono text-xs font-bold tabular-nums"
                      style={{ color: f.hexAccent }}
                    >
                      {formatCurrency(f.prices[24])}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSpotlight(f.id)}
                  className="px-4 py-2 bg-surface-container-high text-on-surface border border-outline-variant rounded text-xs font-semibold uppercase tracking-wide hover:border-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Spotlight
                </button>
                <button
                  type="button"
                  onClick={() => onQuickAdd(f.id, 24)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded text-xs font-semibold uppercase tracking-wide hover:opacity-90 transition-opacity duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  style={{
                    backgroundColor: f.hexAccent,
                    color: f.hexOnAccent,
                  }}
                >
                  <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Add 24-Pack</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
