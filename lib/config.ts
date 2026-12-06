/**
 * Central application configuration for PayPulse.
 * Currency, copy disclaimers, and non-UI constants live here so no component
 * hard-codes currency symbols or unverified legal/metric claims.
 */

export interface CurrencyConfig {
  code: string;
  symbol: string;
  locale: string;
}

export const APP_CONFIG = {
  brandName: "PayPulse",
  brandLine: "Save big. Rise higher. Pitch freely.",
  brandPromise: "Bank with us, and doors open.",
  // Currency is configurable here; do not hard-code "$" or "₦" inside components.
  currency: {
    code: "USD",
    symbol: "$",
    locale: "en-US",
  } satisfies CurrencyConfig,
  // Prototype & compliance notices (never claim real insurance, licences, or returns)
  prototypeBanner:
    "Prototype preview — simulated balances and rooms only. No real money, payments, crypto, or KYC.",
  legalDisclaimer:
    "TODO(owner): Add licensed partner bank details, regulatory disclosures, and deposit protection wording before launch.",
  roomSafetyNotice:
    "Never send money to someone you met in a room. Posts are not investment advice or offers; always do your own checks.",
  // TODO(owner): Replace placeholder product metrics with verified figures before public launch
  metrics: {
    activeMembers: "TODO(owner)",
    monthlyVolume: "TODO(owner)",
    appRating: "TODO(owner)",
  },
} as const;

export function formatCurrency(
  value: number,
  options?: {
    showSign?: boolean;
    decimals?: number;
    compact?: boolean;
  }
): string {
  const { showSign = false, decimals = 2, compact = false } = options ?? {};
  const abs = Math.abs(value);
  const sign = value < 0 ? "- " : showSign && value > 0 ? "+ " : "";

  if (compact) {
    const formattedCompact = new Intl.NumberFormat(APP_CONFIG.currency.locale, {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(abs);
    return `${sign}${APP_CONFIG.currency.symbol}${formattedCompact}`;
  }

  const formatted = new Intl.NumberFormat(APP_CONFIG.currency.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);

  return `${sign}${APP_CONFIG.currency.symbol}${formatted}`;
}

export function splitCurrencyParts(value: number): {
  symbol: string;
  whole: string;
  fraction: string;
} {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat(APP_CONFIG.currency.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);
  const [whole, fraction = "00"] = formatted.split(".");
  return {
    symbol: APP_CONFIG.currency.symbol,
    whole: value < 0 ? `-${whole}` : whole,
    fraction: `.${fraction}`,
  };
}

export function formatDepositThreshold(amount: number): string {
  if (amount === 0) {
    return `${APP_CONFIG.currency.symbol}0`;
  }
  const formatted = new Intl.NumberFormat(APP_CONFIG.currency.locale, {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${APP_CONFIG.currency.symbol}${formatted}`;
}
