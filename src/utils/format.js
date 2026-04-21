const moneyFormatters = new Map();

const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

/**
 * @param {string} currencyCode ISO 4217
 */
function getMoneyFormatter(currencyCode) {
  let f = moneyFormatters.get(currencyCode);
  if (!f) {
    f = new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    moneyFormatters.set(currencyCode, f);
  }
  return f;
}

/**
 * @param {string} currencyCode
 */
export function getCurrencyNarrowSymbol(currencyCode) {
  try {
    const parts = new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode,
      currencyDisplay: 'narrowSymbol',
    }).formatToParts(0);
    const sym = parts.find((p) => p.type === 'currency')?.value;
    return sym ?? currencyCode;
  } catch {
    return currencyCode;
  }
}

/**
 * @param {number} amount
 * @param {string} currencyCode ISO 4217
 */
export function formatMoney(amount, currencyCode) {
  return getMoneyFormatter(currencyCode).format(amount);
}

export function formatDateTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return dateTimeFormatter.format(date);
}
