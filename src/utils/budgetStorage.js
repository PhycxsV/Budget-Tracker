const STORAGE_KEY = 'budget-tracker-entries-v1';

function tryParse(json) {
  if (json == null || json === '') return null;
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function isBudgetRow(value) {
  if (value == null || typeof value !== 'object') return false;

  const row = value;
  const validType = row.type === 'income' || row.type === 'expense' || row.type === 'savings';

  const base =
    typeof row.id === 'string' &&
    validType &&
    typeof row.amount === 'number' &&
    Number.isFinite(row.amount) &&
    row.amount >= 0 &&
    typeof row.category === 'string' &&
    typeof row.note === 'string' &&
    typeof row.createdAt === 'string';

  if (!base) return false;

  if (row.type === 'savings') {
    if (row.goalId != null && typeof row.goalId !== 'string') return false;
  }
  if ((row.type === 'expense' || row.type === 'savings') && row.fundingSource != null) {
    if (typeof row.fundingSource !== 'string') return false;
  }

  return true;
}

function normalizeRow(row) {
  const clean = {
    id: row.id,
    createdAt: row.createdAt,
    type: row.type,
    amount: row.amount,
    category: row.category,
    note: row.note,
  };
  if (row.type === 'savings') {
    clean.goalId = typeof row.goalId === 'string' && row.goalId.trim() !== '' ? row.goalId : null;
  }
  if (row.type === 'expense' || row.type === 'savings') {
    clean.fundingSource =
      typeof row.fundingSource === 'string' && row.fundingSource.trim() !== ''
        ? row.fundingSource
        : null;
  }
  return clean;
}

export function loadBudgetEntries() {
  if (typeof window === 'undefined') return [];

  const parsed = tryParse(window.localStorage.getItem(STORAGE_KEY));
  if (!Array.isArray(parsed)) return [];

  return parsed.filter(isBudgetRow).map(normalizeRow);
}

export function saveBudgetEntries(entries) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Quota or privacy mode — fail silently; UI still works for the session.
  }
}
