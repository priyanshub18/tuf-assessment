import {
  startOfMonth,
  endOfMonth,
  areIntervalsOverlapping,
  isSameMonth,
} from "date-fns";
import type { DateRange } from "../../types/calendar";
import { parseLocalYmd } from "./formatting";
import { normalizeRange } from "./rangeSelection";
import { formatMonthYear, formatRangeLabel } from "./formatting";

export function dateRangeFromNotesKey(key: string): DateRange | null {
  if (key.startsWith("date:")) {
    const d = parseLocalYmd(key.slice(5));
    return Number.isNaN(d.getTime()) ? null : { start: d, end: null };
  }
  if (key.startsWith("range:")) {
    const rest = key.slice(6);
    const m = /^(\d{4}-\d{2}-\d{2}):(\d{4}-\d{2}-\d{2})$/.exec(rest);
    if (!m) return null;
    const start = parseLocalYmd(m[1]);
    const end = parseLocalYmd(m[2]);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
    return { start, end };
  }
  if (key.startsWith("month:")) {
    const rest = key.slice(6);
    const m = /^(\d{4})-(\d{2})$/.exec(rest);
    if (!m) return null;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = new Date(y, mo - 1, 1);
    return Number.isNaN(d.getTime()) ? null : { start: d, end: null };
  }
  return null;
}

export function formatNotesKeyLabel(key: string): string {
  const range = dateRangeFromNotesKey(key);
  if (!range?.start) return key;
  if (key.startsWith("month:")) {
    return `${formatMonthYear(range.start)} (month note)`;
  }
  return formatRangeLabel(range);
}

export function formatNotesKeyDateSubtitle(key: string): string {
  const range = dateRangeFromNotesKey(key);
  if (!range?.start) return "";
  if (key.startsWith("month:")) {
    return formatMonthYear(range.start);
  }
  return formatRangeLabel(range);
}

export function notesKeyTouchesMonth(key: string, monthAnchor: Date): boolean {
  if (key.startsWith("month:")) {
    const r = dateRangeFromNotesKey(key);
    if (!r?.start) return false;
    return isSameMonth(r.start, monthAnchor);
  }
  if (key.startsWith("date:")) {
    const r = dateRangeFromNotesKey(key);
    if (!r?.start) return false;
    return isSameMonth(r.start, monthAnchor);
  }
  if (key.startsWith("range:")) {
    const r = dateRangeFromNotesKey(key);
    if (!r?.start || !r.end) return false;
    const { start, end } = normalizeRange(r.start, r.end);
    const m0 = startOfMonth(monthAnchor);
    const m1 = endOfMonth(monthAnchor);
    return areIntervalsOverlapping(
      { start, end },
      { start: m0, end: m1 },
    );
  }
  return false;
}

export function sortTimestampForNotesKey(key: string): number {
  const range = dateRangeFromNotesKey(key);
  if (!range?.start) return 0;
  if (key.startsWith("range:") && range.end) {
    const { end } = normalizeRange(range.start, range.end);
    return end.getTime();
  }
  if (key.startsWith("month:")) {
    return endOfMonth(range.start).getTime();
  }
  return range.start.getTime();
}
