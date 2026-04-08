import { useCallback, useEffect, useId, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { addYears, setMonth, startOfMonth } from "date-fns";

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export interface MiniMonthSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Month currently shown on the wall calendar */
  anchorMonth: Date;
  /** Jump without flip animation */
  onJump: (monthStart: Date) => void;
  disabled?: boolean;
}

export default function MiniMonthSheet({
  open,
  onOpenChange,
  anchorMonth,
  onJump,
  disabled,
}: MiniMonthSheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const year = anchorMonth.getFullYear();
  const monthIndex = anchorMonth.getMonth();

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  const pickMonth = useCallback(
    (idx: number) => {
      const next = startOfMonth(setMonth(startOfMonth(anchorMonth), idx));
      onJump(next);
      onOpenChange(false);
    },
    [anchorMonth, onJump, onOpenChange],
  );

  const shiftYear = useCallback(
    (delta: number) => {
      onJump(startOfMonth(addYears(anchorMonth, delta)));
    },
    [anchorMonth, onJump],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLButtonElement>("button[data-mini-focus]")?.focus();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[55] bg-stone-900/20 backdrop-blur-[1px]"
            aria-hidden
            onClick={close}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed left-1/2 top-[max(4.5rem,12vh)] z-[60] w-[min(92vw,300px)] -translate-x-1/2 rounded-xl border border-stone-200/90 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
          >
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div className="flex h-9 items-center gap-1">
                  <button
                    type="button"
                    data-mini-focus
                    onClick={() => shiftYear(-1)}
                    disabled={disabled}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    aria-label="Previous year"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={2} />
                  </button>
                  <span
                    id={titleId}
                    className="min-w-[4.5rem] text-center font-display text-base font-semibold tabular-nums text-stone-800"
                  >
                    {year}
                  </span>
                  <button
                    type="button"
                    onClick={() => shiftYear(1)}
                    disabled={disabled}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    aria-label="Next year"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={2} />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 text-stone-400">
                  <CalendarDays className="h-4 w-4" strokeWidth={2} aria-hidden />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    Jump
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {MONTH_SHORT.map((label, idx) => {
                  const isActive = idx === monthIndex;
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={disabled}
                      onClick={() => pickMonth(idx)}
                      className={`rounded-lg px-2 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:opacity-40 ${
                        isActive
                          ? "bg-amber-100 text-amber-900 ring-1 ring-amber-200/80"
                          : "bg-stone-50/80 text-stone-700 hover:bg-stone-100"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-center text-[11px] leading-snug text-stone-500">
                Opens this month instantly — no page flip.
              </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
