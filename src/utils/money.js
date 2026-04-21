/**
 * Largest amount we accept (guards typo-pasted giant numbers).
 */
export const MAX_MONEY_AMOUNT = 99_999_999.99;

/**
 * Parses user-entered amount strings (allows commas). Returns cents-rounded float or null.
 */
export function parseMoneyInput(raw) {
  const normalized = String(raw).trim().replace(/,/g, '');
  if (normalized === '') return null;

  const value = Number.parseFloat(normalized);
  if (!Number.isFinite(value)) return null;

  return Math.round(value * 100) / 100;
}

/**
 * @returns {{ ok: true, amount: number } | { ok: false, message: string }}
 */
export function validateMoneyInput(raw) {
  const trimmed = String(raw).trim();

  if (trimmed === '') {
    return { ok: false, message: 'Enter an amount.' };
  }

  const normalized = trimmed.replace(/,/g, '');
  if ((normalized.match(/\./g) ?? []).length > 1) {
    return { ok: false, message: 'Use at most one decimal point.' };
  }
  if (!/^-?\d*\.?\d*$/.test(normalized)) {
    return { ok: false, message: 'Use digits only (optional decimals).' };
  }

  const amount = parseMoneyInput(trimmed);
  if (amount == null) {
    return { ok: false, message: 'That doesn’t look like a valid number.' };
  }

  if (amount <= 0) {
    return { ok: false, message: 'Amount must be greater than zero.' };
  }

  if (amount > MAX_MONEY_AMOUNT) {
    return { ok: false, message: `Enter an amount up to ${MAX_MONEY_AMOUNT.toLocaleString()}.` };
  }

  return { ok: true, amount };
}
