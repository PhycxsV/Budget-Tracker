export function summarizeBudget(entries) {
  const totals = entries.reduce(
    (acc, row) => {
      if (row.type === 'income') acc.income += row.amount;
      else if (row.type === 'expense') acc.expenses += row.amount;
      else if (row.type === 'savings') acc.savings += row.amount;
      return acc;
    },
    { income: 0, expenses: 0, savings: 0 },
  );

  return {
    totalIncome: totals.income,
    totalExpenses: totals.expenses,
    totalSavings: totals.savings,
    balance: totals.income - totals.expenses - totals.savings,
  };
}

/**
 * @param {Array<{type: 'income' | 'expense' | 'savings'; amount: number; category?: string; fundingSource?: string | null}>} entries
 * @param {string} incomeSource
 */
export function summarizeBudgetByIncomeSource(entries, incomeSource) {
  if (!incomeSource || incomeSource === 'all') {
    return summarizeBudget(entries);
  }

  const totals = entries.reduce(
    (acc, row) => {
      if (row.type === 'income' && row.category === incomeSource) acc.income += row.amount;
      if (row.type === 'expense' && row.fundingSource === incomeSource) acc.expenses += row.amount;
      if (row.type === 'savings' && row.fundingSource === incomeSource) acc.savings += row.amount;
      return acc;
    },
    { income: 0, expenses: 0, savings: 0 },
  );

  return {
    totalIncome: totals.income,
    totalExpenses: totals.expenses,
    totalSavings: totals.savings,
    balance: totals.income - totals.expenses - totals.savings,
  };
}

/**
 * @param {'income' | 'expense' | 'savings'} kind
 */
export function totalsByCategory(entries, kind) {
  const map = new Map();
  for (const row of entries) {
    if (row.type !== kind) continue;
    map.set(row.category, (map.get(row.category) ?? 0) + row.amount);
  }
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Compute savings amount per goal derived from entries.
 * @param {{ type: string; goalId?: string | null; amount: number }[]} entries
 */
export function savingsByGoal(entries) {
  const map = new Map();
  for (const row of entries) {
    if (row.type !== 'savings') continue;
    const key = row.goalId ?? '__general__';
    map.set(key, (map.get(key) ?? 0) + row.amount);
  }
  return map;
}
