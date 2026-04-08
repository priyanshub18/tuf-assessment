import { format, isSameDay } from "date-fns";
import type { DateRange } from "../../types/calendar";
import { normalizeRange } from "./rangeSelection";

/** Parse `YYYY-MM-DD` as a local calendar date (avoids UTC shift from `Date` string parsing). */
export function parseLocalYmd(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  if (y == null || m == null || d == null) return new Date(NaN);
  return new Date(y, m - 1, d);
}

/** `YYYY-MM-DD` for the user's local calendar (pairs with parseLocalYmd; do not use toISOString). */
export function formatLocalYmd(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatMonthYear(date: Date): string {
  return format(date, "MMMM yyyy");
}

export function formatDateShort(date: Date): string {
  return format(date, "MMM d");
}

export function formatRangeLabel(range: DateRange): string {
  if (!range.start) return "Select a date range";
  if (!range.end) return formatDateShort(range.start);
  const { start, end } = normalizeRange(range.start, range.end);
  if (isSameDay(start, end)) return formatDateShort(start);
  return `${formatDateShort(start)} \u2013 ${formatDateShort(end)}`;
}
