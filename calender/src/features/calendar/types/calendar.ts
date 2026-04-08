import type { NotesMap } from "../lib/notesStorage";

/** Domain types for the wall calendar feature. */

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  dayNumber: number;
  key: string;
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export type DaySelectionState =
  | "none"
  | "start"
  | "end"
  | "inRange"
  | "hoverPreview";

export interface MonthAccent {
  primary: string;
  light: string;
  ring: string;
  text: string;
}

export type FlipDirection = 1 | -1 | 0;

export interface SavedNoteItem {
  key: string;
  label: string;
  preview: string;
}

export interface UseCalendarReturn {
  currentMonth: Date;
  overlayMonth: Date | null;
  overlayDays: CalendarDay[];
  flipStarted: boolean;
  flipDirection: FlipDirection;
  goToNextMonth: () => void;
  goToPrevMonth: () => void;
  goToToday: () => void;
  /** Set visible month without flip animation (mini picker / programmatic jump). */
  jumpToMonth: (monthStart: Date) => void;
  calendarDays: CalendarDay[];
  selectedRange: DateRange;
  hoveredDate: Date | null;
  setHoveredDate: (d: Date | null) => void;
  handleDayClick: (d: Date) => void;
  clearSelection: () => void;
  notesKey: string;
  notes: string;
  setNotes: (v: string) => void;
  savedNotesList: SavedNoteItem[];
  /** Full notes map for export / indicators (read-only usage). */
  notesMap: NotesMap;
  openSavedNote: (key: string) => void;
  removeNote: (key: string) => void;
}
