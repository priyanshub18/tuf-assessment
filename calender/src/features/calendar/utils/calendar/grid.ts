import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addDays,
  format,
  isSameMonth,
  isToday,
} from "date-fns";
import { GRID_CELL_COUNT } from "../../../../constants/calendar";
import type { CalendarDay } from "../../types/calendar";

export function getCalendarDays(monthDate: Date): CalendarDay[] {
  const monthStart = startOfMonth(monthDate);
  const monthEnd = endOfMonth(monthDate);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const naturalDays = eachDayOfInterval({ start: gridStart, end: gridEnd });

  while (naturalDays.length < GRID_CELL_COUNT) {
    naturalDays.push(addDays(naturalDays[naturalDays.length - 1], 1));
  }

  return naturalDays.map((date) => ({
    date,
    isCurrentMonth: isSameMonth(date, monthDate),
    isToday: isToday(date),
    dayNumber: date.getDate(),
    key: format(date, "yyyy-MM-dd"),
  }));
}
