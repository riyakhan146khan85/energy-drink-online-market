import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DEFAULT_VARIETY_SLOTS,
  FLAVORS,
  formatCurrency,
  getFlavorById,
  VARIETY_CASE_PRICE,
} from '../data/flavors';
import type { FlavorId } from '../types/store';

interface VarietyDropProps {
  onAddVariety: (slots: FlavorId[]) => void;
}

export function VarietyDrop({ onAddVariety }: VarietyDropProps) {
  const [slots, setSlots] = useState<FlavorId[]>(DEFAULT_VARIETY_SLOTS);
  const [customizing, setCustomizing] = useState(false);

  const slotNames = slots.map((id) => getFlavorById(id).name).join(', ');
  const perCan = VARIETY_CASE_PRICE / 24;

  const updateSlot = (index: number, flavorId: FlavorId) => {
    setSlots((prev) => prev.map((val, i) => (i === index ? flavorId : val)));
  };

  return (
    <section id="drops" className="max-w-7xl mx-auto px-6 pb-12 scroll-mt-16">
      <div className="bg-surface-container border border-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Mixed Variety Drop
            </span>
            <h2 className="font-headline text-3xl font-bold uppercase tracking-tight text-on-surface">
              Build Your 24-Can Variety Case
            </h2>
            <p className="text-sm text-on-surface-variant max-w-prose">
              Mix {slotNames} in one 24-pack case (8 cans each) for{' '}
              <span className="font-mono text-on-surface tabular-nums">
                {formatCurrency(VARIETY_CASE_PRICE)}
              </span>{' '}
              ({formatCurrency(perCan)}/can) with free cold-pack shipping.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-3">
            <button
              type="button"
              onClick={() => setCustomizing((prev) => !prev)}
              aria-expanded={customizing}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-surface-container-high text-on-surface border border-outline-variant rounded text-sm font-semibold uppercase tracking-wider hover:border-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{customizing ? 'Hide Mix' : 'Customize'}</span>
              {customizing ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onAddVariety(slots)}
              className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded text-sm font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-primary-container cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Add Variety Case
            </button>
          </div>
        </div>

        {customizing && (
          <div className="pt-6 border-t border-outline-variant grid grid-cols-1 md:grid-cols-3 gap-4">
            {slots.map((slotFlavorId, idx) => {
              const chosen = getFlavorById(slotFlavorId);
              return (
                <div
                  key={idx}
                  className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Slot {idx + 1} · 8 Cans
                    </span>
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: chosen.hexAccent }}
                      aria-hidden="true"
                    />
                  </div>
                  <select
                    aria-label={`Select flavor for slot ${idx + 1}`}
                    value={slotFlavorId}
                    onChange={(e) => updateSlot(idx, e.target.value as FlavorId)}
                    className="w-full bg-surface-container-high border border-outline-variant rounded px-3 py-2 text-sm text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                  >
                    {FLAVORS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name} ({f.sugar})
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
