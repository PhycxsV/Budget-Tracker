import { useId, useState } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { INCOME_CATEGORY_OPTIONS } from '../utils/categories';
import { getCurrencyNarrowSymbol } from '../utils/format';
import { validateMoneyInput } from '../utils/money';
import {
  amountInput,
  fieldErrorText,
  fieldLabel,
  primaryButton,
  quietButton,
  selectInput,
  surfaceCard,
  textInput,
} from '../ui/presets';

export function SavingsGoalsView({ goals, balance, sourceAvailableBalance, onAddGoal, onRemoveGoal, onContribute }) {
  const { formatMoney, currencyCode } = useCurrency();
  const symbol = getCurrencyNarrowSymbol(currencyCode);
  const errId = useId();

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [formError, setFormError] = useState('');

  const [contributingGoalId, setContributingGoalId] = useState(null);
  const [contributeAmount, setContributeAmount] = useState('');
  const [contributeSource, setContributeSource] = useState(INCOME_CATEGORY_OPTIONS[0]?.value ?? 'salary');
  const [contributeError, setContributeError] = useState('');

  function handleAddGoal(e) {
    e.preventDefault();
    setFormError('');
    const n = name.trim();
    if (!n) {
      setFormError('Enter a name for this goal.');
      return;
    }

    let targetAmount = null;
    if (String(target).trim() !== '') {
      const tr = validateMoneyInput(target);
      if (!tr.ok) {
        setFormError(tr.message);
        return;
      }
      targetAmount = tr.amount;
    }

    onAddGoal({ name: n, targetAmount });
    setName('');
    setTarget('');
  }

  function openContribute(goalId) {
    setContributingGoalId(goalId);
    setContributeAmount('');
    setContributeSource(INCOME_CATEGORY_OPTIONS[0]?.value ?? 'salary');
    setContributeError('');
  }

  function handleContributeSubmit(e) {
    e.preventDefault();
    const result = validateMoneyInput(contributeAmount);
    if (!result.ok) {
      setContributeError(result.message);
      return;
    }
    const availableForSource = sourceAvailableBalance?.[contributeSource] ?? 0;
    if (result.amount > availableForSource) {
      setContributeError('You do not have enough available money for this contribution.');
      return;
    }
    onContribute({ goalId: contributingGoalId, amount: result.amount, fundingSource: contributeSource });
    setContributingGoalId(null);
    setContributeAmount('');
    setContributeError('');
  }

  return (
    <div className="flex flex-col gap-10">
      <section className={surfaceCard} aria-labelledby="goals-form-heading">
        <h2 id="goals-form-heading" className="text-lg font-semibold text-slate-900">
          New saving goal
        </h2>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">
          Name what you are saving for and optionally set a target amount. Add money to it anytime
          with Contribute — that moves it out of your available balance.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleAddGoal} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="goal-name" className={fieldLabel}>
                Goal name
              </label>
              <input
                id="goal-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={textInput}
                placeholder="e.g. New laptop"
                maxLength={80}
              />
            </div>
            <div>
              <label htmlFor="goal-target" className={fieldLabel}>
                Target <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  {symbol}
                </span>
                <input
                  id="goal-target"
                  inputMode="decimal"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className={amountInput}
                  placeholder="—"
                />
              </div>
            </div>
          </div>
          {formError ? (
            <p id={errId} className={fieldErrorText} role="alert">
              {formError}
            </p>
          ) : null}
          <div className="flex justify-end pt-1">
            <button type="submit" className={primaryButton}>
              Add goal
            </button>
          </div>
        </form>
      </section>

      <section className={surfaceCard} aria-labelledby="goals-list-heading">
        <h2 id="goals-list-heading" className="text-lg font-semibold text-slate-900">
          Your goals
        </h2>
        {goals.length === 0 ? (
          <p className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50/80 px-5 py-10 text-center text-sm leading-relaxed text-slate-600">
            No goals yet. Add one above to start saving.
          </p>
        ) : (
          <ul className="mt-8 divide-y divide-slate-100">
            {goals.map((g) => {
              const pct =
                g.targetAmount && g.targetAmount > 0
                  ? Math.min(100, Math.round((g.amount / g.targetAmount) * 100))
                  : null;
              return (
                <li key={g.id} className="flex flex-col gap-4 py-5 first:pt-0">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">{g.name}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Saved: <span className="tabular-nums">{formatMoney(g.amount)}</span>
                        {g.targetAmount != null ? (
                          <>
                            {' '}
                            · Target{' '}
                            <span className="tabular-nums">{formatMoney(g.targetAmount)}</span>
                            {pct != null ? (
                              <span className="text-slate-400"> ({pct}%)</span>
                            ) : null}
                          </>
                        ) : null}
                      </p>
                      {pct != null ? (
                        <div className="mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-sky-500 transition-[width]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      ) : null}
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        className={primaryButton}
                        onClick={() => openContribute(g.id)}
                      >
                        Contribute
                      </button>
                      <button
                        type="button"
                        className={quietButton}
                        onClick={() => onRemoveGoal(g.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {contributingGoalId === g.id ? (
                    <form
                      onSubmit={handleContributeSubmit}
                      className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                      noValidate
                    >
                      <label htmlFor={`contrib-${g.id}`} className={fieldLabel}>
                        Amount to move into this goal
                      </label>
                      <div className="mb-3">
                        <label htmlFor={`contrib-source-${g.id}`} className={fieldLabel}>
                          Use money from income source
                        </label>
                        <select
                          id={`contrib-source-${g.id}`}
                          value={contributeSource}
                          onChange={(e) => setContributeSource(e.target.value)}
                          className={selectInput}
                        >
                          {INCOME_CATEGORY_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                        <div className="relative flex-1">
                          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                            {symbol}
                          </span>
                          <input
                            id={`contrib-${g.id}`}
                            inputMode="decimal"
                            value={contributeAmount}
                            onChange={(e) => {
                              setContributeAmount(e.target.value);
                              if (contributeError) setContributeError('');
                            }}
                            className={amountInput}
                            placeholder="0.00"
                            autoFocus
                          />
                        </div>
                        <div className="flex w-full gap-2 sm:w-auto sm:shrink-0">
                          <button type="submit" className={primaryButton}>
                            Save
                          </button>
                          <button
                            type="button"
                            className={quietButton}
                            onClick={() => setContributingGoalId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-slate-500">
                        Available from selected source:{' '}
                        <span className="tabular-nums">
                          {formatMoney(sourceAvailableBalance?.[contributeSource] ?? 0)}
                        </span>
                      </p>
                      {contributeError ? (
                        <p className={fieldErrorText} role="alert">
                          {contributeError}
                        </p>
                      ) : null}
                    </form>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
