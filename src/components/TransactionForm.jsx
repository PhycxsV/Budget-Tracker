import { useId, useMemo, useState } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { getCategoryOptions, INCOME_CATEGORY_OPTIONS } from '../utils/categories';
import { getCurrencyNarrowSymbol } from '../utils/format';
import { validateMoneyInput } from '../utils/money';
import {
  amountInput,
  fieldErrorText,
  fieldLabel,
  primaryButton,
  selectInput,
  surfaceCard,
  textInput,
} from '../ui/presets';

const NOTE_MAX = 120;

export function TransactionForm({ variant, onSubmitEntry }) {
  const { currencyCode } = useCurrency();
  const amountErrorId = useId();
  const symbol = getCurrencyNarrowSymbol(currencyCode);

  const categoryOptions = useMemo(() => getCategoryOptions(variant), [variant]);

  const [category, setCategory] = useState(
    () => categoryOptions[0]?.value ?? (variant === 'income' ? 'salary' : 'food'),
  );
  const [fields, setFields] = useState({ amount: '', note: '' });
  const [fundingSource, setFundingSource] = useState(INCOME_CATEGORY_OPTIONS[0]?.value ?? 'salary');
  const [amountError, setAmountError] = useState('');

  function validateAmountOnBlur() {
    const trimmed = String(fields.amount).trim();
    if (trimmed === '') {
      setAmountError('');
      return;
    }
    const result = validateMoneyInput(fields.amount);
    setAmountError(result.ok ? '' : result.message);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const result = validateMoneyInput(fields.amount);
    if (!result.ok) {
      setAmountError(result.message);
      return;
    }

    onSubmitEntry({
      type: variant,
      amount: result.amount,
      category,
      note: fields.note.trim(),
      ...(variant === 'expense' ? { fundingSource } : {}),
    });

    setFields({ amount: '', note: '' });
    setAmountError('');
  }

  const title = variant === 'income' ? 'Add income' : 'Add expense';
  const description =
    variant === 'income'
      ? 'Log money coming in — salary, refunds, side income, anything.'
      : 'Record what you spent and how much. Pick a category to organize your spending.';
  const submitLabel = variant === 'income' ? 'Add income' : 'Add expense';

  return (
    <section className={surfaceCard} aria-labelledby={`form-heading-${variant}`}>
      <h2 id={`form-heading-${variant}`} className="text-lg font-semibold text-slate-900">
        {title}
      </h2>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">{description}</p>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`amount-${variant}`} className={fieldLabel}>
              Amount <span className="text-slate-400">(required)</span>
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                {symbol}
              </span>
              <input
                id={`amount-${variant}`}
                name="amount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0.00"
                value={fields.amount}
                onChange={(e) => {
                  setFields((f) => ({ ...f, amount: e.target.value }));
                  if (amountError) setAmountError('');
                }}
                onBlur={validateAmountOnBlur}
                aria-invalid={amountError ? true : undefined}
                aria-describedby={amountError ? amountErrorId : undefined}
                className={`${amountInput} ${
                  amountError ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-900/15' : ''
                }`}
              />
            </div>
            {amountError ? (
              <p id={amountErrorId} className={fieldErrorText} role="alert">
                {amountError}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`category-${variant}`} className={fieldLabel}>
              Category
            </label>
            <select
              id={`category-${variant}`}
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectInput}
            >
              {categoryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {variant === 'expense' ? (
          <div>
            <label htmlFor="expense-funding-source" className={fieldLabel}>
              Pay from income source
            </label>
            <select
              id="expense-funding-source"
              value={fundingSource}
              onChange={(e) => setFundingSource(e.target.value)}
              className={selectInput}
            >
              {INCOME_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
            <label htmlFor={`note-${variant}`} className={fieldLabel}>
              What was this for?{' '}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <span className="text-xs tabular-nums text-slate-400 sm:text-right" aria-live="polite">
              {fields.note.length}/{NOTE_MAX}
            </span>
          </div>
          <input
            id={`note-${variant}`}
            name="note"
            type="text"
            maxLength={NOTE_MAX}
            placeholder={variant === 'income' ? 'e.g. January pay' : 'e.g. Weekly groceries'}
            value={fields.note}
            onChange={(e) => setFields((f) => ({ ...f, note: e.target.value }))}
            className={`mt-3 ${textInput}`}
          />
        </div>

        <div className="flex justify-end pt-1">
          <button type="submit" className={primaryButton}>
            {submitLabel}
          </button>
        </div>
      </form>
    </section>
  );
}
