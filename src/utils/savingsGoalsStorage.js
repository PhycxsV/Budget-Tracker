const STORAGE_KEY = 'budget-tracker-savings-goals-v1';

function tryParse(json) {
  if (json == null || json === '') return null;
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function isGoalRow(value) {
  if (value == null || typeof value !== 'object') return false;
  const row = value;
  return (
    typeof row.id === 'string' &&
    typeof row.name === 'string' &&
    row.name.trim().length > 0 &&
    (row.targetAmount == null ||
      (typeof row.targetAmount === 'number' &&
        Number.isFinite(row.targetAmount) &&
        row.targetAmount >= 0)) &&
    typeof row.createdAt === 'string'
  );
}

function normalizeRow(row) {
  return {
    id: row.id,
    createdAt: row.createdAt,
    name: row.name,
    targetAmount:
      row.targetAmount != null && Number.isFinite(row.targetAmount) && row.targetAmount > 0
        ? row.targetAmount
        : null,
  };
}

export function loadSavingsGoals() {
  if (typeof window === 'undefined') return [];
  const parsed = tryParse(window.localStorage.getItem(STORAGE_KEY));
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isGoalRow).map(normalizeRow);
}

export function saveSavingsGoals(goals) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  } catch {
    // ignore
  }
}
