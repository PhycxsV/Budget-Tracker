import { DEFAULT_CURRENCY } from './currencies';

const KEY = 'budget-tracker-currency-v1';

export function loadCurrencyPreference() {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(KEY);
  if (raw == null || raw === '') return null;
  return raw;
}

export function saveCurrencyPreference(code) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY, code);
  } catch {
    // ignore
  }
}

export function getDefaultOrSavedCurrency() {
  return loadCurrencyPreference() ?? DEFAULT_CURRENCY;
}
