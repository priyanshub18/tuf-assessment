/**
 * Calendar domain utilities — grid, ranges, formatting, notes keys, hero image URL.
 * Prefer importing from here for a stable public API.
 */

export { getCalendarDays } from "./grid";
export {
  parseLocalYmd,
  formatLocalYmd,
  formatMonthYear,
  formatDateShort,
  formatRangeLabel,
} from "./formatting";
export {
  normalizeRange,
  isDateInRange,
  getDaySelectionState,
} from "./rangeSelection";
export {
  dateRangeFromNotesKey,
  formatNotesKeyLabel,
  formatNotesKeyDateSubtitle,
  notesKeyTouchesMonth,
  sortTimestampForNotesKey,
} from "./notesKey";
export { dateHasSavedNote, buildNoteIndicatorSet } from "./noteIndicators";
export {
  buildWeekText,
  buildMonthNotesTxt,
  buildMonthIcs,
  downloadTextFile,
  copyTextToClipboard,
} from "./exportNotes";
export { getMonthImageUrl } from "./monthMedia";

export type {
  CalendarDay,
  DateRange,
  DaySelectionState,
  MonthAccent,
} from "../../types/calendar";

export {
  WEEKDAY_LABELS,
  WEEKDAY_FULL,
  GRID_CELL_COUNT,
  FLIP_MS,
} from "../../../../constants/calendar";

export {
  MONTH_ACCENT,
  MONTH_ACCENT_RGB,
  MONTH_GRADIENTS,
} from "../../../../constants/calendarTheme";
