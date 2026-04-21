import { useCurrency } from '../context/CurrencyContext';

/**
 * @param {{
 *   segments: { key: string; label: string; amount: number; color: string }[];
 *   totalRing: number;
 *   cashBalance: number;
 *   overAllocated: boolean;
 * }} props
 */
export function SavingsAllocationRing({ segments, totalRing, cashBalance, overAllocated }) {
  const { formatMoney } = useCurrency();

  if (totalRing <= 0 || segments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
        <div
          className="flex h-40 w-40 items-center justify-center rounded-full border border-dashed border-slate-200 bg-slate-50 text-sm leading-relaxed text-slate-500"
          aria-hidden
        >
          No split yet
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-slate-600">
          Add a saving goal and set how much you are putting toward it to see this ring fill in.
        </p>
      </div>
    );
  }

  let angle = -90;
  const layers = segments.map((seg) => {
    const span = (seg.amount / totalRing) * 360;
    const start = angle;
    const end = angle + span;
    angle = end;
    return { ...seg, start, end };
  });

  const gradientStops = layers
    .map((layer) => `${layer.color} ${layer.start}deg ${layer.end}deg`)
    .join(', ');

  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:gap-12">
      <div className="relative shrink-0">
        <div
          className="h-44 w-44 rounded-full shadow-sm ring-1 ring-slate-200/80 sm:h-52 sm:w-52"
          style={{
            background: `conic-gradient(from -90deg, ${gradientStops})`,
          }}
          role="img"
          aria-label="Saving goals versus unassigned cash"
        />
        <div className="absolute inset-[20%] flex flex-col items-center justify-center gap-0.5 rounded-full border border-slate-100 bg-white px-3 text-center shadow-inner">
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">Balance</p>
          <p className="text-lg font-semibold tabular-nums leading-tight text-slate-900 sm:text-xl">
            {formatMoney(cashBalance)}
          </p>
          {overAllocated ? (
            <p className="mt-1 max-w-[8rem] text-center text-[10px] font-medium leading-snug text-amber-800">
              Goals exceed balance
            </p>
          ) : null}
        </div>
      </div>

      <ul className="w-full max-w-sm space-y-3 text-sm">
        {segments.map((seg) => {
          const pct = totalRing > 0 ? Math.round((seg.amount / totalRing) * 100) : 0;
          return (
            <li
              key={seg.key}
              className="flex flex-col gap-2 rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-slate-900/10"
                  style={{ backgroundColor: seg.color }}
                  aria-hidden
                />
                <span className="truncate font-medium text-slate-800">{seg.label}</span>
              </span>
              <span className="tabular-nums text-slate-600 sm:shrink-0">
                {formatMoney(seg.amount)}
                <span className="ml-1.5 text-xs text-slate-400">({pct}%)</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
