import { DISPLAY_CURRENCY, DISPLAY_LOCALE } from "@/lib/config";

const wholeFormatter = new Intl.NumberFormat(DISPLAY_LOCALE, {
  style: "currency",
  currency: DISPLAY_CURRENCY,
  maximumFractionDigits: 0,
});

const fractionalFormatter = new Intl.NumberFormat(DISPLAY_LOCALE, {
  style: "currency",
  currency: DISPLAY_CURRENCY,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** ₹85,000 for whole amounts, ₹2,50,000.50 when there are paise */
export function formatAmount(amount: number) {
  return Number.isInteger(amount)
    ? wholeFormatter.format(amount)
    : fractionalFormatter.format(amount);
}

/**
 * Backend timestamps come from Postgres now() stored without a timezone, i.e.
 * the database server's local time. JS parses zone-less ISO strings as local
 * time too, which matches while server and user share a timezone.
 */
export function parseBackendDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: string | null | undefined) {
  const date = parseBackendDate(value);
  if (!date) return null;
  return new Intl.DateTimeFormat(DISPLAY_LOCALE, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
