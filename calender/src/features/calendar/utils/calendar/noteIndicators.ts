import { endOfDay, isSameMonth, isWithinInterval, startOfDay } from "date-fns";
import type { NotesMap } from "../../lib/notesStorage";
import { formatLocalYmd } from "./formatting";
import { dateRangeFromNotesKey } from "./notesKey";
import { normalizeRange } from "./rangeSelection";

/** True if any non-empty saved note applies to this calendar day (date, range, or month-wide). */
export function dateHasSavedNote(date: Date, allNotes: NotesMap): boolean {
  const dayStart = startOfDay(date);

  for (const [key, text] of Object.entries(allNotes)) {
    if (typeof text !== "string" || text.trim().length === 0) continue;

    if (key.startsWith("date:")) {
      const rest = key.slice(5);
      if (rest === formatLocalYmd(date)) return true;
      continue;
    }

    if (key.startsWith("range:")) {
      const r = dateRangeFromNotesKey(key);
      if (!r?.start || !r.end) continue;
      const { start, end } = normalizeRange(r.start, r.end);
      if (
        isWithinInterval(dayStart, {
          start: startOfDay(start),
          end: endOfDay(end),
        })
      ) {
        return true;
      }
      continue;
    }

    if (key.startsWith("month:")) {
      const r = dateRangeFromNotesKey(key);
      if (r?.start && isSameMonth(date, r.start)) return true;
    }
  }

  return false;
}

/**
 * Set of `yyyy-MM-dd` keys for days in `calendarDayKeys` that have at least one saved note.
 * Only includes keys present in `calendarDayKeys` (the visible grid).
 */
export function buildNoteIndicatorSet(
  calendarDayKeys: string[],
  allNotes: NotesMap,
): Set<string> {
  const set = new Set<string>();
  for (const key of calendarDayKeys) {
    const [y, m, d] = key.split("-").map(Number);
    if (y == null || m == null || d == null) continue;
    const date = new Date(y, m - 1, d);
    if (Number.isNaN(date.getTime())) continue;
    if (dateHasSavedNote(date, allNotes)) set.add(key);
  }
  return set;
}

/** Week reference: selection start, else first day of visible month. */
export function weekAnchorDate(visibleMonth: Date, selectedStart: Date | null): Date {
  return selectedStart ?? visibleMonth;
}
