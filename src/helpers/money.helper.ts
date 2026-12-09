// src/helpers/money.helper.ts

/** Currencies stored as WHOLE units (no minor unit) - displayed without /100. */
export const ZERO_DECIMAL_CURRENCIES = ["mmk", "jpy", "krw", "vnd"] as const;

export function isZeroDecimalCurrency(currency?: string | null): boolean {
  return ZERO_DECIMAL_CURRENCIES.includes(
    (currency || "").toLowerCase() as (typeof ZERO_DECIMAL_CURRENCIES)[number],
  );
}

/**
 * Format a payment amount for display.
 *
 * Amounts in the payment tables follow the store convention: USD/SGD are in
 * minor units (divide by 100 for display); zero-decimal currencies such as
 * MMK are stored as whole units (the MMQR gateway expects whole kyats too).
 */
export function formatMoney(
  amount: number,
  currency: string = "usd",
  locale?: string,
): string {
  const lower = (currency || "usd").toLowerCase();
  const zeroDecimal = isZeroDecimalCurrency(lower);

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: lower.toUpperCase(),
    minimumFractionDigits: zeroDecimal ? 0 : 2,
    maximumFractionDigits: zeroDecimal ? 0 : 2,
  }).format(zeroDecimal ? amount : amount / 100);
}

/**
 * Format credit balances/amounts consistently with Mobile:
 * - Whole integers omit decimals (`480`, `5,760`, `0`)
 * - Magnitudes < 10 (1 digit) use up to 4 decimal places (`9.4998`)
 * - Magnitudes 10 to < 100 (2 digits) use up to 3 decimal places (`12.346`)
 * - Magnitudes >= 100 use up to 2 decimal places (`100.46`)
 */
export function formatCredits(value: number, locale?: string): string {
  if (!Number.isFinite(value)) return "0";
  const magnitude = Math.abs(value);
  const maxDecimals = magnitude >= 100 ? 2 : magnitude >= 10 ? 3 : 4;
  const rounded = Number(value.toFixed(maxDecimals));
  if (Object.is(rounded, -0) || rounded === 0) return "0";
  if (Number.isInteger(rounded)) {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
    }).format(rounded);
  }
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(rounded);
}
