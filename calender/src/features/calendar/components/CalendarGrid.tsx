import { memo, useMemo } from "react";
import CalendarDay from "./CalendarDay";
import CalendarWeekdayRow from "./CalendarWeekdayRow";
import { MONTH_ACCENT } from "../../../constants/calendarTheme";
import { getDaySelectionState } from "../utils/calendar/index";
import type { CalendarDay as CalendarDayModel, DateRange } from "../types/calendar";

export interface CalendarGridProps {
  currentMonth: Date;
  calendarDays: CalendarDayModel[];
  /** Grid day `key` values (`yyyy-MM-dd`) that have at least one saved note. */
  daysWithNoteKeys: Set<string>;
  selectedRange: DateRange;
  hoveredDate: Date | null;
  onDaySelect: (date: Date) => void;
  onDayHover: (date: Date | null) => void;
}

function CalendarGrid({
  currentMonth,
  calendarDays,
  daysWithNoteKeys,
  selectedRange,
  hoveredDate,
  onDaySelect,
  onDayHover,
}: CalendarGridProps) {
  const accent = MONTH_ACCENT[currentMonth.getMonth()];

  const dayStates = useMemo(
    () =>
      calendarDays.map((day) => ({
        day,
        state: getDaySelectionState(day.date, selectedRange, hoveredDate),
      })),
    [calendarDays, selectedRange, hoveredDate],
  );

  return (
    <div className="px-5 pb-5 pt-2 sm:px-8 sm:pb-6 sm:pt-3" role="grid" aria-label="Calendar grid">
      <CalendarWeekdayRow />

      <div className="grid grid-cols-7 gap-0" role="rowgroup">
        {dayStates.map(({ day, state }) => (
          <CalendarDay
            key={day.key}
            day={day}
            selectionState={state}
            accent={accent}
            hasSavedNote={daysWithNoteKeys.has(day.key)}
            onSelect={onDaySelect}
            onHover={onDayHover}
          />
        ))}
      </div>
    </div>
  );
}

export default memo(CalendarGrid);
