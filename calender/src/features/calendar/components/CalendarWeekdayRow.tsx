import { memo } from "react";
import { WEEKDAY_FULL, WEEKDAY_LABELS } from "../../../constants/calendar";

function CalendarWeekdayRow() {
  return (
    <div className="mb-1.5 grid grid-cols-7 gap-0" role="row">
      {WEEKDAY_LABELS.map((label, i) => (
        <div
          key={label}
          role="columnheader"
          aria-label={WEEKDAY_FULL[i]}
          className="flex items-center justify-center py-2 text-[11px] font-bold tracking-widest text-gray-400 uppercase sm:text-xs"
        >
          {label}
        </div>
      ))}
    </div>
  );
}

export default memo(CalendarWeekdayRow);
