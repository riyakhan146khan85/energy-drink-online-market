import { FLAVORS, formatCurrency } from '../data/flavors';
import type { FlavorId } from '../types/store';

interface PriceMatrixProps {
  activeFlavorId: FlavorId;
  onSpotlight: (id: FlavorId) => void;
}

export function PriceMatrix({ activeFlavorId, onSpotlight }: PriceMatrixProps) {
  return (
    <section
      id="price-matrix"
      className="max-w-7xl mx-auto px-6 pb-12 flex flex-col gap-6 scroll-mt-16"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="font-headline text-3xl font-bold uppercase tracking-tight text-on-surface">
          Flavor Price &amp; Nutrition Matrix
        </h2>
        <p className="text-sm text-on-surface-variant">
          Compare single-can, 4-pack, and 24-pack case pricing alongside sugar and calorie counts. Select any row to spotlight it above.
        </p>
      </div>

      <div className="w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-md">
        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead className="bg-surface-container-high border-b border-outline-variant">
            <tr>
              <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Flavor &amp; Color
              </th>
              <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Lineup
              </th>
              <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                1-Can (16 oz)
              </th>
              <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                4-Pack
              </th>
              <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                24-Pack Case
              </th>
              <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Sugar / Cal
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {FLAVORS.map((f) => {
              const perCan = f.prices[24] / 24;
              const isSelected = f.id === activeFlavorId;
              return (
                <tr
                  key={f.id}
                  onClick={() => onSpotlight(f.id)}
                  className={`cursor-pointer transition-colors duration-150 hover:bg-surface-container-high ${
                    isSelected ? 'bg-surface-container-low' : ''
                  }`}
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: f.hexAccent }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-on-surface">{f.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-semibold text-on-surface-variant">
                    {f.lineup}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-on-surface tabular-nums">
                    {formatCurrency(f.prices[1])}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-on-surface tabular-nums">
                    {formatCurrency(f.prices[4])}
                  </td>
                  <td
                    className="px-4 py-3.5 font-mono text-xs font-bold tabular-nums"
                    style={{ color: f.hexAccent }}
                  >
                    {formatCurrency(f.prices[24])} ({formatCurrency(perCan)}/ea)
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-on-surface-variant tabular-nums">
                    {f.sugar} · {f.calories}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
