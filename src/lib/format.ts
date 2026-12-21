export function money(value: number, digits = 0): string {
  if (!Number.isFinite(value)) value = 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function moneyExact(value: number): string {
  return money(value, 2);
}

export function moneyPrecise(value: number): string {
  if (!Number.isFinite(value)) value = 0;
  const roundedToCents = Math.round(value * 100) / 100;
  const needsMoreDigits = Math.abs(value) > 0 && Math.abs(value - roundedToCents) >= 0.00005;
  return money(value, needsMoreDigits ? 4 : 2);
}

export function pct(value: number, digits = 1): string {
  if (!Number.isFinite(value)) value = 0;
  return `${(value * 100).toFixed(digits)}%`;
}

export function num(value: number, digits = 1): string {
  if (!Number.isFinite(value)) value = 0;
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function clampNumber(value: number, min = 0): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, value);
}

export function parseAmount(value: string): number {
  const cleaned = value.replace(/[$,\s]/g, "");
  if (cleaned === "" || cleaned === ".") return 0;
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

export function sanitizeAmountInput(value: string): string {
  const cleaned = value.replace(/[^0-9.]/g, "");
  const dot = cleaned.indexOf(".");
  if (dot === -1) return cleaned;
  return `${cleaned.slice(0, dot + 1)}${cleaned.slice(dot + 1).replace(/\./g, "")}`;
}

export function formatCurrencyInput(value: string): string {
  if (value.trim() === "") return "";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(parseAmount(value));
}

export function wholeDollars(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round(value);
}
