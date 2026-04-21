import { useCurrency } from '../context/CurrencyContext';
import { buildAllocationSegments } from '../utils/allocationRing';
import { surfaceCard } from '../ui/presets';
import { SavingsAllocationRing } from './SavingsAllocationRing';

export function DashboardView({ balance, totalIncome, totalExpenses, totalSavings, goalsWithAmounts }) {
  const { formatMoney } = useCurrency();
  const ring = buildAllocationSegments(goalsWithAmounts, balance);

  return (
    <div className="flex flex-col gap-10">
      <section className={surfaceCard} aria-labelledby="dash-overview-heading">
        <h2 id="dash-overview-heading" className="text-lg font-semibold text-slate-900">
          Overview
        </h2>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">
          Your money at a glance. Balance is what is still available to spend after expenses and
          savings contributions.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatBlock label="Total balance" value={formatMoney(balance)} tone="neutral" />
          <StatBlock label="Total income" value={formatMoney(totalIncome)} tone="in" />
          <StatBlock label="Total expenses" value={formatMoney(totalExpenses)} tone="out" />
          <StatBlock label="Total savings" value={formatMoney(totalSavings)} tone="save" />
        </div>
      </section>

      <section className={surfaceCard} aria-labelledby="dash-ring-heading">
        <h2 id="dash-ring-heading" className="text-lg font-semibold text-slate-900">
          Savings vs available cash
        </h2>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">
          Each slice is a savings goal. The light slice is how much of your balance is still
          available.
        </p>
        <div className="mt-10">
          <SavingsAllocationRing
            segments={ring.segments}
            totalRing={ring.totalRing}
            cashBalance={ring.cashBalance}
            overAllocated={ring.overAllocated}
          />
        </div>
      </section>
    </div>
  );
}

function StatBlock({ label, value, tone }) {
  const box =
    tone === 'in'
      ? 'border-emerald-100 bg-emerald-50/40'
      : tone === 'out'
        ? 'border-rose-100 bg-rose-50/40'
        : tone === 'save'
          ? 'border-sky-100 bg-sky-50/40'
          : 'border-slate-200 bg-slate-50/80';

  const valueClass =
    tone === 'in'
      ? 'text-emerald-800'
      : tone === 'out'
        ? 'text-rose-900'
        : tone === 'save'
          ? 'text-sky-800'
          : 'text-slate-900';

  return (
    <div className={`rounded-xl border px-4 py-4 sm:px-5 ${box}`}>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className={`text-xl font-semibold tabular-nums ${valueClass}`}>{value}</p>
    </div>
  );
}
