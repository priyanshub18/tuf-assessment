import {
  isSameDay,
  isBefore,
  isWithinInterval,
} from "date-fns";
import type { DateRange, DaySelectionState } from "../../types/calendar";

export function normalizeRange(a: Date, b: Date): { start: Date; end: Date } {
  return isBefore(a, b) ? { start: a, end: b } : { start: b, end: a };
}

export function isDateInRange(date: Date, range: DateRange): boolean {
  if (!range.start || !range.end) return false;
  const { start, end } = normalizeRange(range.start, range.end);
  return isWithinInterval(date, { start, end });
}

export function getDaySelectionState(
  date: Date,
  range: DateRange,
  hoveredDate: Date | null,
): DaySelectionState {
  if (range.start && isSameDay(date, range.start)) return "start";
  if (range.end && isSameDay(date, range.end)) return "end";
  if (range.start && range.end && isDateInRange(date, range)) return "inRange";

  if (range.start && !range.end && hoveredDate) {
    const preview = normalizeRange(range.start, hoveredDate);
    if (
      isWithinInterval(date, { start: preview.start, end: preview.end }) &&
      !isSameDay(date, range.start)
    ) {
      return "hoverPreview";
    }
  }

  return "none";
}
