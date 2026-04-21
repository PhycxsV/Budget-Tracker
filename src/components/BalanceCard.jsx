import { useCurrency } from '../context/CurrencyContext';
import { INCOME_CATEGORY_OPTIONS, getCategoryLabel } from '../utils/categories';
import { quietButton, surfaceCard } from '../ui/presets';

export function BalanceCard({
  balance,
  totalIncome,
  totalExpenses,
  totalSavings,
  balanceViewMode,
  onBalanceViewModeChange,
  balanceIncomeSource,
  onBalanceIncomeSourceChange,
}) {
  const { formatMoney } = useCurrency();
  const compactSelect =
    'rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 shadow-sm outline-none ' +
    'hover:border-slate-300 focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10';

  return (
    <section className={surfaceCard} aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="sr-only">
        Financial overview
      </h2>

      {onBalanceViewModeChange ? (
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Balance view</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className={`${quietButton} ${balanceViewMode === 'overall' ? 'border-slate-300 bg-slate-100 text-slate-900' : ''}`}
              onClick={() => onBalanceViewModeChange('overall')}
            >
              Overall
            </button>
            <button
              type="button"
              className={`${quietButton} ${balanceViewMode === 'filtered' ? 'border-slate-300 bg-slate-100 text-slate-900' : ''}`}
              onClick={() => onBalanceViewModeChange('filtered')}
            >
              Filtered
            </button>
            {balanceViewMode === 'filtered' && onBalanceIncomeSourceChange ? (
              <select
                aria-label="Income source filter"
                className={`${compactSelect} w-full sm:w-auto`}
                value={balanceIncomeSource}
                onChange={(e) => onBalanceIncomeSourceChange(e.target.value)}
              >
                {INCOME_CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {getCategoryLabel(opt.value)}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div>
          <StatLabel>Total balance</StatLabel>
          <p className="text-3xl font-semibold tabular-nums tracking-tight text-slate-900">
            {formatMoney(balance)}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Income minus expenses and savings contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
          <div>
            <StatLabel>Income</StatLabel>
            <p className="text-lg font-semibold tabular-nums text-emerald-700 sm:text-xl">
              {formatMoney(totalIncome)}
            </p>
          </div>
          <div>
            <StatLabel>Expenses</StatLabel>
            <p className="text-lg font-semibold tabular-nums text-rose-700 sm:text-xl">
              {formatMoney(totalExpenses)}
            </p>
          </div>
          <div>
            <StatLabel>Savings</StatLabel>
            <p className="text-lg font-semibold tabular-nums text-sky-700 sm:text-xl">
              {formatMoney(totalSavings)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatLabel({ children }) {
  return (
    <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-slate-500">{children}</p>
  );
}
