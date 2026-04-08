import { useCallback, useEffect, useId, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CalendarDays,
  ChevronLeft,
  CircleDot,
  FileText,
  Keyboard,
  List,
  MousePointer2,
  Sparkles,
  StickyNote,
  X,
} from "lucide-react";
import { setTutorialDismissed } from "../lib/tutorialStorage";

export interface TutorialOverlayProps {
  open: boolean;
  onClose: () => void;
}

const TIPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Keyboard,
    title: "Keyboard shortcuts",
    body: "← and → flip months (when focus isn’t in the notes box). T jumps to today and selects it. Esc clears your date selection—or closes the month picker first if it’s open.",
  },
  {
    icon: CalendarDays,
    title: "Jump to any month",
    body: "Click the month name in the header to open a compact sheet. Pick a month and year to jump there instantly without flipping one page at a time.",
  },
  {
    icon: MousePointer2,
    title: "Hover & click dates",
    body: "Hover a day to preview the highlight. Click once to start a selection, click again to finish a range—or double-pick one day for a single-day note.",
  },
  {
    icon: CircleDot,
    title: "Note dots on the grid",
    body: "A small amber dot under a day means saved notes touch that date—handy for scanning the month before opening each range.",
  },
  {
    icon: StickyNote,
    title: "Notes for days, ranges, or the month",
    body: "With dates selected, your note attaches to those days. With nothing selected, you’re editing a note for the whole visible month. Everything auto-saves in your browser.",
  },
  {
    icon: List,
    title: "Saved notes this month",
    body: "The list under “This month” jumps you back to that date or range. Use the trash icon to remove a saved note.",
  },
  {
    icon: FileText,
    title: "Export & print",
    body: "Copy the current week as text, download this month as .txt or .ics, or use Print month for a clean layout without the wall-calendar chrome.",
  },
  {
    icon: CalendarCheck,
    title: "Today button",
    body: "The Today control in the header does the same as the T shortcut: current month and today selected.",
  },
  {
    icon: ChevronLeft,
    title: "Header arrows",
    body: "Chevrons change months with the flip animation. You can also clear your date pick with the × next to “Editing” in the notes panel for month-wide notes.",
  },
];

const tipMid = Math.ceil(TIPS.length / 2);
const TIPS_LEFT = TIPS.slice(0, tipMid);
const TIPS_RIGHT = TIPS.slice(tipMid);

function TipBlock({
  icon: Icon,
  title,
  body,
}: (typeof TIPS)[number]) {
  return (
    <li className="flex gap-3 border-b border-stone-100 py-3.5 last:border-b-0 first:pt-0 last:pb-1">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600">
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-stone-900">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-stone-600">{body}</p>
      </div>
    </li>
  );
}

export default function TutorialOverlay({ open, onClose }: TutorialOverlayProps) {
  const titleId = useId();
  const gotItRef = useRef<HTMLButtonElement>(null);

  const handleGotIt = useCallback(() => {
    setTutorialDismissed();
    onClose();
  }, [onClose]);

  const handleLater = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    gotItRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleLater();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleLater]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="wall-calendar-tutorial"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-stone-900/45 backdrop-blur-[2px]"
            aria-label="Close tutorial"
            onClick={handleLater}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="relative z-10 flex max-h-[min(92vh,720px)] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-[0_25px_80px_rgba(0,0,0,0.2)] ring-1 ring-black/5"
          >
            <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                <button
                  type="button"
                  onClick={handleLater}
                  className="rounded-full p-2 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  aria-label="Close without hiding next visit"
                >
                  <X className="h-5 w-5" strokeWidth={2} />
                </button>
            </div>

            <div className="border-b border-stone-200/80 bg-linear-to-br from-amber-50/90 via-white to-stone-50/80 px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
              <div className="flex items-start gap-3 pr-10">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 shadow-sm ring-1 ring-amber-200/60">
                  <Sparkles className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="min-w-0 pt-0.5">
                  <h2
                    id={titleId}
                    className="font-display text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl"
                  >
                    How to use this calendar
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">
                    Quick tour of what you can do on the wall calendar.
                  </p>
                </div>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 sm:px-6">
              <div className="grid grid-cols-1 gap-x-8 gap-y-0 md:grid-cols-2">
                <ul className="space-y-0">
                  {TIPS_LEFT.map((tip) => (
                    <TipBlock key={tip.title} {...tip} />
                  ))}
                </ul>
                <ul className="space-y-0 md:border-l md:border-stone-100 md:pl-8">
                  {TIPS_RIGHT.map((tip) => (
                    <TipBlock key={tip.title} {...tip} />
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-stone-200/80 bg-stone-50/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-center text-xs text-stone-500 sm:text-left">
                Press <kbd className="rounded border border-stone-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-stone-700 shadow-sm">Esc</kbd>{" "}
                to close. On the calendar, <kbd className="rounded border border-stone-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-stone-700 shadow-sm">T</kbd>{" "}
                is today and arrow keys change month when you’re not typing notes. Open this again with{" "}
                <span className="font-medium text-stone-700">Help</span>.
              </p>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:gap-2">
                <button
                  type="button"
                  onClick={handleLater}
                  className="rounded-lg border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 shadow-sm transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  Maybe later
                </button>
                <button
                  ref={gotItRef}
                  type="button"
                  onClick={handleGotIt}
                  className="rounded-lg bg-stone-800 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
                >
                  Got it, don’t show again
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
