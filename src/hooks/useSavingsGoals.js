import { useCallback, useEffect, useState } from 'react';
import { createSavingsGoal } from '../utils/savingsGoal';
import { loadSavingsGoals, saveSavingsGoals } from '../utils/savingsGoalsStorage';

export function useSavingsGoals() {
  const [goals, setGoals] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setGoals(loadSavingsGoals());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    saveSavingsGoals(goals);
  }, [goals, isReady]);

  const addGoal = useCallback((draft) => {
    setGoals((prev) => [createSavingsGoal(draft), ...prev]);
  }, []);

  const removeGoal = useCallback((id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }, []);

  return { goals, addGoal, removeGoal, isReady };
}
