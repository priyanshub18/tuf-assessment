/** Shared calendar grid and interaction timing. */

export const GRID_CELL_COUNT = 42;

export const WEEKDAY_LABELS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
] as const;

export const WEEKDAY_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/** Wall-calendar page flip duration (must match overlay transition in InteractiveWallCalendar). */
export const FLIP_MS = 900;
