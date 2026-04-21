import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { DEFAULT_CURRENCY } from '../utils/currencies';
import { loadCurrencyPreference, saveCurrencyPreference } from '../utils/currencyStorage';
import { formatMoney } from '../utils/format';

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currencyCode, setCurrencyCodeState] = useState(DEFAULT_CURRENCY);

  useEffect(() => {
    const saved = loadCurrencyPreference();
    if (saved) setCurrencyCodeState(saved);
  }, []);

  useEffect(() => {
    saveCurrencyPreference(currencyCode);
  }, [currencyCode]);

  const setCurrencyCode = useCallback((code) => {
    setCurrencyCodeState(code);
  }, []);

  const formatForAccount = useCallback(
    (amount) => formatMoney(amount, currencyCode),
    [currencyCode],
  );

  const value = useMemo(
    () => ({
      currencyCode,
      setCurrencyCode,
      formatMoney: formatForAccount,
    }),
    [currencyCode, setCurrencyCode, formatForAccount],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return ctx;
}
