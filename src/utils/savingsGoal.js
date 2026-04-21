function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `goal_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/**
 * @param {{ name: string; targetAmount: number | null }} draft
 */
export function createSavingsGoal(draft) {
  return {
    id: newId(),
    createdAt: new Date().toISOString(),
    name: draft.name.trim(),
    targetAmount:
      draft.targetAmount != null && Number.isFinite(draft.targetAmount) && draft.targetAmount > 0
        ? draft.targetAmount
        : null,
  };
}
