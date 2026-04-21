import { ExpenseItem } from './ExpenseItem';
import { surfaceCard } from '../ui/presets';

export function TransactionList({
  title,
  subtitle,
  entries,
  onDelete,
  goalNameById,
  emptyIcon: EmptyIcon,
  emptyTitle,
  emptyHint,
}) {
  const isEmpty = entries.length === 0;

  return (
    <section className={surfaceCard} aria-labelledby="txn-list-heading">
      <header className="space-y-2">
        <h2 id="txn-list-heading" className="text-lg font-semibold text-slate-900">
          {title}
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-slate-600">{subtitle}</p>
      </header>

      {isEmpty ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-200 bg-gradient-to-b from-slate-50/90 to-white px-4 py-10 text-center sm:mt-10 sm:px-6 sm:py-12">
          {EmptyIcon ? (
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500 ring-1 ring-inset ring-slate-200/80">
              <EmptyIcon className="h-5 w-5" aria-hidden />
            </div>
          ) : null}
          <p className="text-sm font-medium text-slate-800">{emptyTitle}</p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-600">{emptyHint}</p>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-slate-100" role="list">
          {entries.map((entry) => (
            <ExpenseItem
              key={entry.id}
              entry={entry}
              onDelete={onDelete}
              goalNameById={goalNameById}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
