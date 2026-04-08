import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, CalendarCheck } from "lucide-react";
import { formatMonthYear } from "../utils/calendar/index";
import MiniMonthSheet from "./MiniMonthSheet";

export interface CalendarHeaderProps {
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onJumpMonth: (monthStart: Date) => void;
  miniPickerOpen: boolean;
  onMiniPickerOpenChange: (open: boolean) => void;
  disabled?: boolean;
}

function CalendarHeader({
  currentMonth,
  onPrevMonth,
  onNextMonth,
  onToday,
  onJumpMonth,
  miniPickerOpen,
  onMiniPickerOpenChange,
  disabled,
}: CalendarHeaderProps) {
  const togglePicker = useCallback(() => {
    if (disabled) return;
    onMiniPickerOpenChange(!miniPickerOpen);
  }, [disabled, miniPickerOpen, onMiniPickerOpenChange]);

  return (
    <header className="flex items-center justify-between border-b border-stone-200/90 bg-linear-to-b from-stone-50/90 to-white px-5 py-3 sm:px-8 sm:py-3.5 print:border-stone-300 print:bg-white">
      <div className="flex items-center gap-0.5 print:hidden">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={onPrevMonth}
          disabled={disabled}
          className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-blue-400 sm:h-10 sm:w-10"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={onNextMonth}
          disabled={disabled}
          className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-blue-400 sm:h-10 sm:w-10"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </motion.button>
      </div>

      <div className="relative flex min-w-0 flex-1 justify-center px-1">
        <motion.button
          type="button"
          whileHover={disabled ? undefined : { scale: 1.02 }}
          whileTap={disabled ? undefined : { scale: 0.98 }}
          onClick={togglePicker}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={miniPickerOpen}
          aria-label={`${formatMonthYear(currentMonth)}. Open month picker`}
          className="font-display inline-flex max-w-full items-center gap-1 rounded-lg px-2 py-1 text-center text-sm font-medium tracking-tight text-stone-600 transition-colors hover:bg-stone-100/80 hover:text-stone-900 disabled:cursor-not-allowed disabled:opacity-40 print:pointer-events-none print:hover:bg-transparent sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <span className="truncate" aria-live="polite" aria-atomic="true">
            {formatMonthYear(currentMonth)}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 opacity-60 transition-transform print:hidden sm:h-4 sm:w-4 ${miniPickerOpen ? "rotate-180" : ""}`}
            strokeWidth={2}
            aria-hidden
          />
        </motion.button>
        <MiniMonthSheet
          open={miniPickerOpen}
          onOpenChange={onMiniPickerOpenChange}
          anchorMonth={currentMonth}
          onJump={onJumpMonth}
          disabled={disabled}
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onToday}
        disabled={disabled}
        className="flex shrink-0 items-center gap-1.5 rounded-full border border-stone-200/80 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 shadow-sm transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-blue-400 print:hidden sm:px-3.5 sm:py-2 sm:text-sm"
        aria-label="Go to today"
      >
        <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span>Today</span>
      </motion.button>
    </header>
  );
}

export default memo(CalendarHeader);
