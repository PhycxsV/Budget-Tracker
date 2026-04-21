import { SUPPORTED_CURRENCIES } from '../utils/currencies';
import { fieldLabel, selectInput } from '../ui/presets';

export function CurrencyPicker({ value, onChange, id = 'currency-picker' }) {
  return (
    <div className="w-full sm:w-auto sm:min-w-[220px]">
      <label htmlFor={id} className={fieldLabel}>
        Currency
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectInput}>
        {SUPPORTED_CURRENCIES.map(({ code, label }) => (
          <option key={code} value={code}>
            {code} — {label}
          </option>
        ))}
      </select>
      <p className="mt-2 max-w-prose text-xs leading-relaxed text-slate-500">
        Display & export use this currency. Stored amounts are numeric; pick what matches how you
        think about money.
      </p>
    </div>
  );
}
