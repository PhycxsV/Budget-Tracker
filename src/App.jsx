import { useCallback, useMemo, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BalanceCard } from './components/BalanceCard';
import { BudgetSkeleton } from './components/BudgetSkeleton';
import { DashboardView } from './components/DashboardView';
import { ReceiptIcon, WalletIcon } from './components/icons';
import { SavingsGoalsView } from './components/SavingsGoalsView';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { useBudgetEntries } from './hooks/useBudgetEntries';
import { useSavingsGoals } from './hooks/useSavingsGoals';
import { INCOME_CATEGORY_OPTIONS, getCategoryLabel } from './utils/categories';
import { summarizeBudgetByIncomeSource, savingsByGoal, summarizeBudget } from './utils/budgetSummary';
import { selectInput } from './ui/presets';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [balanceViewMode, setBalanceViewMode] = useState('overall');
  const [balanceIncomeSource, setBalanceIncomeSource] = useState(INCOME_CATEGORY_OPTIONS[0]?.value ?? 'salary');
  const [incomeFilter, setIncomeFilter] = useState('all');

  const { entries, addEntry, removeEntry, isReady: entriesReady } = useBudgetEntries();
  const { goals, addGoal, removeGoal, isReady: goalsReady } = useSavingsGoals();

  const appReady = entriesReady && goalsReady;

  const summary = useMemo(() => summarizeBudget(entries), [entries]);
  const filteredSummary = useMemo(
    () => summarizeBudgetByIncomeSource(entries, balanceIncomeSource),
    [entries, balanceIncomeSource],
  );
  const activeSummary = balanceViewMode === 'filtered' ? filteredSummary : summary;
  const incomeEntries = useMemo(() => entries.filter((e) => e.type === 'income'), [entries]);
  const filteredIncomeEntries = useMemo(
    () =>
      incomeFilter === 'all'
        ? incomeEntries
        : incomeEntries.filter((e) => e.category === incomeFilter),
    [incomeEntries, incomeFilter],
  );
  const expenseEntries = useMemo(() => entries.filter((e) => e.type === 'expense'), [entries]);
  const savingsEntries = useMemo(() => entries.filter((e) => e.type === 'savings'), [entries]);
  const sourceAvailableBalance = useMemo(
    () =>
      Object.fromEntries(
        INCOME_CATEGORY_OPTIONS.map((opt) => [
          opt.value,
          summarizeBudgetByIncomeSource(entries, opt.value).balance,
        ]),
      ),
    [entries],
  );


  const savingsMap = useMemo(() => savingsByGoal(entries), [entries]);

  const goalsWithAmounts = useMemo(
    () =>
      goals.map((g) => ({
        ...g,
        amount: savingsMap.get(g.id) ?? 0,
      })),
    [goals, savingsMap],
  );

  const goalNameById = useMemo(
    () => Object.fromEntries(goals.map((g) => [g.id, g.name])),
    [goals],
  );

  const handleContribute = useCallback(
    ({ goalId, amount, fundingSource }) => {
      if (!goalId || !Number.isFinite(amount) || amount <= 0) return;
      const goalName = goals.find((g) => g.id === goalId)?.name ?? '';
      addEntry({
        type: 'savings',
        amount,
        category: 'savings',
        goalId,
        fundingSource,
        note: goalName ? `Contribution to ${goalName}` : 'Savings contribution',
      });
    },
    [addEntry, goals],
  );

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl px-3 py-8 sm:px-6 sm:py-14 lg:max-w-5xl">
        <AppHeader activePage={activePage} onNavigate={setActivePage} />

        {!appReady ? (
          <BudgetSkeleton />
        ) : (
          <div className="flex flex-col gap-10">
            {activePage === 'dashboard' ? (
              <DashboardView
                balance={activeSummary.balance}
                totalIncome={activeSummary.totalIncome}
                totalExpenses={activeSummary.totalExpenses}
                totalSavings={activeSummary.totalSavings}
                goalsWithAmounts={goalsWithAmounts}
              />
            ) : null}

            {activePage === 'income' ? (
              <>
                <BalanceCard
                  balance={activeSummary.balance}
                  totalIncome={activeSummary.totalIncome}
                  totalExpenses={activeSummary.totalExpenses}
                  totalSavings={activeSummary.totalSavings}
                  balanceViewMode={balanceViewMode}
                  onBalanceViewModeChange={setBalanceViewMode}
                  balanceIncomeSource={balanceIncomeSource}
                  onBalanceIncomeSourceChange={setBalanceIncomeSource}
                />
                <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
                  <div className="lg:col-span-2">
                    <TransactionForm variant="income" onSubmitEntry={addEntry} />
                  </div>
                  <div className="lg:col-span-3">
                    <div className="mb-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="w-full sm:min-w-[14rem] sm:w-auto">
                        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                          Filter income logs
                        </label>
                        <select
                          className={selectInput}
                          value={incomeFilter}
                          onChange={(e) => setIncomeFilter(e.target.value)}
                        >
                          <option value="all">All income types</option>
                          {INCOME_CATEGORY_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {getCategoryLabel(opt.value)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <p className="text-sm text-slate-600 sm:text-right">
                        Showing <strong>{filteredIncomeEntries.length}</strong> log
                        {filteredIncomeEntries.length === 1 ? '' : 's'}
                      </p>
                    </div>
                    <TransactionList
                      title="Income entries"
                      subtitle={
                        incomeFilter === 'all'
                          ? 'Money you have logged as coming in.'
                          : `Income logs filtered by ${getCategoryLabel(incomeFilter)}.`
                      }
                      entries={filteredIncomeEntries}
                      onDelete={removeEntry}
                      emptyIcon={WalletIcon}
                      emptyTitle="No income yet"
                      emptyHint="Add a salary, refund, or any money coming in to grow your balance."
                    />
                  </div>
                </div>
              </>
            ) : null}

            {activePage === 'expenses' ? (
              <>
                <BalanceCard
                  balance={activeSummary.balance}
                  totalIncome={activeSummary.totalIncome}
                  totalExpenses={activeSummary.totalExpenses}
                  totalSavings={activeSummary.totalSavings}
                  balanceViewMode={balanceViewMode}
                  onBalanceViewModeChange={setBalanceViewMode}
                  balanceIncomeSource={balanceIncomeSource}
                  onBalanceIncomeSourceChange={setBalanceIncomeSource}
                />
                <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
                  <div className="lg:col-span-2">
                    <TransactionForm variant="expense" onSubmitEntry={addEntry} />
                  </div>
                  <div className="lg:col-span-3">
                    <TransactionList
                      title="Expense entries"
                      subtitle="Every expense is subtracted from your balance."
                      entries={expenseEntries}
                      onDelete={removeEntry}
                      emptyIcon={ReceiptIcon}
                      emptyTitle="No expenses yet"
                      emptyHint="Record purchases and bills here. Categorize them to see where money is going."
                    />
                  </div>
                </div>
              </>
            ) : null}

            {activePage === 'savings' ? (
              <>
                <BalanceCard
                  balance={activeSummary.balance}
                  totalIncome={activeSummary.totalIncome}
                  totalExpenses={activeSummary.totalExpenses}
                  totalSavings={activeSummary.totalSavings}
                  balanceViewMode={balanceViewMode}
                  onBalanceViewModeChange={setBalanceViewMode}
                  balanceIncomeSource={balanceIncomeSource}
                  onBalanceIncomeSourceChange={setBalanceIncomeSource}
                />
                <SavingsGoalsView
                  goals={goalsWithAmounts}
                  balance={activeSummary.balance}
                  sourceAvailableBalance={sourceAvailableBalance}
                  onAddGoal={addGoal}
                  onRemoveGoal={removeGoal}
                  onContribute={handleContribute}
                />
                <TransactionList
                  title="Savings contributions"
                  subtitle="Every contribution moves money out of your balance and into a goal."
                  entries={savingsEntries}
                  onDelete={removeEntry}
                  goalNameById={goalNameById}
                  emptyIcon={WalletIcon}
                  emptyTitle="No contributions yet"
                  emptyHint="Tap Contribute on a goal to move some of your balance into savings."
                />
              </>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
