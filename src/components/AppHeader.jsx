import { useCurrency } from '../context/CurrencyContext';
import { CurrencyPicker } from './CurrencyPicker';

const NAV = [
  { id: 'dashboard', label: 'Home' },
  { id: 'income', label: 'Income' },
  { id: 'expenses', label: 'Expenses' },
  { id: 'savings', label: 'Savings' },
];

export function AppHeader({ activePage, onNavigate }) {
  const { currencyCode, setCurrencyCode } = useCurrency();

  return (
    <header className="mb-10 border-b border-slate-200/80 pb-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Budget Tracker
          </h1>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">
            Track your money simply — add income, log expenses, move cash into savings goals.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end sm:gap-4">
          <CurrencyPicker value={currencyCode} onChange={setCurrencyCode} />
        </div>
      </div>

      <nav className="mt-8" aria-label="Main sections">
        <div className="-mx-1 overflow-x-auto px-1 pb-1">
          <div className="inline-flex min-w-full gap-2 rounded-xl border border-slate-200 bg-slate-100/80 p-1.5 sm:min-w-0">
            {NAV.map(({ id, label }) => (
              <NavPill key={id} active={activePage === id} onClick={() => onNavigate(id)}>
                {label}
              </NavPill>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavPill({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/25 sm:px-4 sm:py-3 ${
        active
          ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200'
          : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
      }`}
    >
      {children}
    </button>
  );
}
