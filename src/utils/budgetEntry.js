function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `entry_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/**
 * @param {{
 *   type: 'income' | 'expense' | 'savings';
 *   amount: number;
 *   category?: string;
 *   note?: string;
 *   goalId?: string | null;
 *   fundingSource?: string | null;
 * }} draft
 */
export function createBudgetEntry(draft) {
  const entry = {
    id: newId(),
    createdAt: new Date().toISOString(),
    type: draft.type,
    amount: draft.amount,
    category: draft.category ?? '',
    note: draft.note ?? '',
  };

  if (draft.type === 'savings') {
    entry.goalId = typeof draft.goalId === 'string' && draft.goalId.trim() !== '' ? draft.goalId : null;
  }
  if (draft.type === 'expense' || draft.type === 'savings') {
    entry.fundingSource =
      typeof draft.fundingSource === 'string' && draft.fundingSource.trim() !== ''
        ? draft.fundingSource
        : null;
  }

  return entry;
}
