import { useCurrency } from '../context/CurrencyContext';
import { getCategoryLabel } from '../utils/categories';
import { formatDateTime } from '../utils/format';
import { listRow, quietButton } from '../ui/presets';

export function ExpenseItem({ entry, onDelete, goalNameById }) {
  const { formatMoney } = useCurrency();
  const isIncome = entry.type === 'income';
  const isSavings = entry.type === 'savings';

  const badgeLabel = isIncome ? 'Income' : isSavings ? 'Savings' : 'Expense';
  const sign = isIncome ? '+' : '-';
  const amountClass = isIncome
    ? 'text-emerald-700'
    : isSavings
      ? 'text-sky-700'
      : 'text-rose-700';

  const secondaryLabel = isSavings
    ? entry.goalId
      ? (goalNameById?.[entry.goalId] ?? 'Removed goal')
      : 'General savings'
    : getCategoryLabel(entry.category);
  const fundingSourceLabel =
    (entry.type === 'expense' || entry.type === 'savings') && entry.fundingSource
      ? getCategoryLabel(entry.fundingSource)
      : null;

  return (
    <li className={listRow}>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <TypeBadge variant={isIncome ? 'income' : isSavings ? 'savings' : 'expense'}>
            {badgeLabel}
          </TypeBadge>
          <span className="text-xs text-slate-500">{secondaryLabel}</span>
          {fundingSourceLabel ? (
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
              from {fundingSourceLabel}
            </span>
          ) : null}
        </div>

        {entry.note ? (
          <p className="mt-2 truncate text-sm font-medium leading-relaxed text-slate-900">{entry.note}</p>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-slate-500">No note</p>
        )}

        <p className="mt-2 text-xs text-slate-400">{formatDateTime(entry.createdAt)}</p>
      </div>

      <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
        <p
          className={`text-right text-sm font-semibold tabular-nums sm:text-lg ${amountClass}`}
        >
          {sign}
          {formatMoney(entry.amount)}
        </p>
        <button type="button" className={quietButton} onClick={() => onDelete(entry.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

function TypeBadge({ variant, children }) {
  const tone =
    variant === 'income'
      ? 'bg-emerald-50 text-emerald-800 ring-emerald-600/20'
      : variant === 'savings'
        ? 'bg-sky-50 text-sky-800 ring-sky-600/20'
        : 'bg-rose-50 text-rose-800 ring-rose-600/20';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${tone}`}
    >
      {children}
    </span>
  );
}
