import { useCallback, useEffect, useState } from 'react';
import { createBudgetEntry } from '../utils/budgetEntry';
import { loadBudgetEntries, saveBudgetEntries } from '../utils/budgetStorage';

export function useBudgetEntries() {
  const [entries, setEntries] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setEntries(loadBudgetEntries());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    saveBudgetEntries(entries);
  }, [entries, isReady]);

  const addEntry = useCallback((draft) => {
    setEntries((prev) => [createBudgetEntry(draft), ...prev]);
  }, []);

  const removeEntry = useCallback((id) => {
    setEntries((prev) => prev.filter((row) => row.id !== id));
  }, []);

  return { entries, addEntry, removeEntry, isReady };
}
