import clsx from "clsx";
import { motion } from "framer-motion";
import { memo, useCallback } from "react";
import type { CalendarDay as CalendarDayModel, DaySelectionState, MonthAccent } from "../types/calendar";
import { bandClasses, selectionClasses, shapeClasses } from "../styles/calendarDayStyles";

export interface CalendarDayProps {
  day: CalendarDayModel;
  selectionState: DaySelectionState;
  accent: MonthAccent;
  hasSavedNote?: boolean;
  onSelect: (date: Date) => void;
  onHover: (date: Date | null) => void;
}

function CalendarDay({
  day,
  selectionState,
  accent,
  hasSavedNote = false,
  onSelect,
  onHover,
}: CalendarDayProps) {
  const handleClick = useCallback(() => onSelect(day.date), [day.date, onSelect]);
  const handleEnter = useCallback(() => onHover(day.date), [day.date, onHover]);
  const handleLeave = useCallback(() => onHover(null), [onHover]);
  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(day.date);
      }
    },
    [day.date, onSelect],
  );

  const isEndpoint = selectionState === "start" || selectionState === "end";
  const band = bandClasses(selectionState, accent);

  return (
    <div className="relative flex items-center justify-center py-0.5">
      {band && <div className={clsx("absolute inset-0", band)} aria-hidden="true" />}

      <motion.button
        whileHover={day.isCurrentMonth ? { scale: 1.18 } : undefined}
        whileTap={day.isCurrentMonth ? { scale: 0.88 } : undefined}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        onClick={handleClick}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onKeyDown={handleKey}
        tabIndex={day.isCurrentMonth ? 0 : -1}
        role="gridcell"
        aria-selected={isEndpoint}
        aria-label={`${day.date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })}${day.isToday ? ", today" : ""}${hasSavedNote ? ", has saved note" : ""}`}
        aria-current={day.isToday ? "date" : undefined}
        className={clsx(
          "relative z-10 flex h-9 w-9 items-center justify-center text-sm font-medium transition-colors sm:h-10 sm:w-10 sm:text-[15px]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
          shapeClasses(selectionState),
          selectionClasses(selectionState, day.isToday, day.isCurrentMonth, accent),
        )}
      >
        {day.dayNumber}
        {hasSavedNote && (
          <span
            className="pointer-events-none absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-amber-600/80 opacity-90 print:bottom-0.5"
            aria-hidden
          />
        )}
      </motion.button>
    </div>
  );
}

export default memo(CalendarDay);
