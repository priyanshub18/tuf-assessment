import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CircleHelp } from "lucide-react";
import CalendarPageView from "./components/CalendarPageView";
import SpiralTopBinding from "./components/SpiralTopBinding";
import CalendarDepthShadows from "./components/CalendarDepthShadows";
import TutorialOverlay from "./components/TutorialOverlay";
import { useCalendar } from "./hooks/useCalendar";
import { isTutorialDismissed } from "./lib/tutorialStorage";
import { FLIP_MS } from "../../constants/calendar";
import type { DateRange } from "./types/calendar";
import { wallCalendarEntranceVariants } from "../../constants/animations";
import { getOverlayFlipStyle } from "./utils/overlayFlipStyle";

export default function InteractiveWallCalendar() {
  const [tutorialOpen, setTutorialOpen] = useState(() => !isTutorialDismissed());
  const [miniPickerOpen, setMiniPickerOpen] = useState(false);

  const {
    currentMonth,
    overlayMonth,
    overlayDays,
    flipStarted,
    flipDirection,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    jumpToMonth,
    calendarDays,
    selectedRange,
    hoveredDate,
    setHoveredDate,
    handleDayClick,
    clearSelection,
    notesKey,
    notes,
    setNotes,
    savedNotesList,
    notesMap,
    openSavedNote,
    removeNote,
  } = useCalendar();

  const isBusy = overlayMonth !== null;

  const goToPrevMonthAndClosePicker = useCallback(() => {
    setMiniPickerOpen(false);
    goToPrevMonth();
  }, [goToPrevMonth]);

  const goToNextMonthAndClosePicker = useCallback(() => {
    setMiniPickerOpen(false);
    goToNextMonth();
  }, [goToNextMonth]);

  const goToTodayAndClosePicker = useCallback(() => {
    setMiniPickerOpen(false);
    goToToday();
  }, [goToToday]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      const inField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.key === "Escape") {
        if (tutorialOpen) return;
        if (miniPickerOpen) {
          e.preventDefault();
          setMiniPickerOpen(false);
          return;
        }
        if (!inField) {
          e.preventDefault();
          clearSelection();
        }
        return;
      }

      if (inField) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevMonthAndClosePicker();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNextMonthAndClosePicker();
        return;
      }
      if (e.key === "t" || e.key === "T") {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        goToTodayAndClosePicker();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    tutorialOpen,
    miniPickerOpen,
    goToPrevMonthAndClosePicker,
    goToNextMonthAndClosePicker,
    goToTodayAndClosePicker,
    clearSelection,
  ]);
  const emptyRange: DateRange = useMemo(() => ({ start: null, end: null }), []);
  const noop = useCallback(() => { }, []);
  const noopStr = useCallback((v: string) => {
    void v;
  }, []);
  const noopJump = useCallback((d: Date) => {
    void d;
  }, []);
  const noopSetPicker = useCallback((_open: boolean) => {
    void _open;
  }, []);

  const overlayStyle = getOverlayFlipStyle(flipDirection, flipStarted, FLIP_MS / 1000);

  return (
    <motion.div
      variants={wallCalendarEntranceVariants}
      initial="hidden"
      animate="visible"
      className="relative mx-auto w-full max-w-6xl px-2 sm:px-4 print:max-w-none print:px-0"
    >
      {tutorialOpen && <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setTutorialOpen(true)}
        className="absolute right-2 top-0 z-30 flex items-center gap-1.5 rounded-full border border-stone-300/90 bg-white/95 px-3 py-1.5 text-xs font-medium text-stone-600 shadow-sm backdrop-blur-sm transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 print:hidden sm:right-3 sm:text-sm"
        aria-label="Open calendar help"
      >
        <CircleHelp className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
        Help
      </motion.button>}

      <TutorialOverlay open={tutorialOpen} onClose={() => setTutorialOpen(false)} />

      <div
        className="relative mx-auto w-full pb-5 [perspective:1600px] print:pb-0 print:[perspective:none]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <CalendarDepthShadows />
        <SpiralTopBinding />
        <article
          id="wall-calendar-print"
          className="relative z-10 overflow-hidden rounded-lg bg-white shadow-[0_4px_15px_rgba(0,0,0,0.08),0_15px_50px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.05] [transform:translateZ(0)] print:overflow-visible print:rounded-none print:shadow-none print:ring-0"
          role="region"
          aria-label="Interactive wall calendar"
        >
          <div className="relative" style={{ perspective: "2000px" }}>
            <div className={isBusy ? "pointer-events-none" : ""}>
              <CalendarPageView
                month={currentMonth}
                days={calendarDays}
                range={isBusy ? emptyRange : selectedRange}
                hovered={isBusy ? null : hoveredDate}
                onDaySelect={isBusy ? noop : handleDayClick}
                onDayHover={isBusy ? noop : setHoveredDate}
                onPrev={goToPrevMonthAndClosePicker}
                onNext={goToNextMonthAndClosePicker}
                onToday={goToTodayAndClosePicker}
                onJumpMonth={isBusy ? noopJump : jumpToMonth}
                miniPickerOpen={isBusy ? false : miniPickerOpen}
                onMiniPickerOpenChange={isBusy ? noopSetPicker : setMiniPickerOpen}
                notesMap={isBusy ? {} : notesMap}
                disabled={isBusy}
                notes={isBusy ? "" : notes}
                notesKey={isBusy ? "" : notesKey}
                savedNotesList={isBusy ? [] : savedNotesList}
                onNotes={isBusy ? noopStr : setNotes}
                onClear={isBusy ? noop : clearSelection}
                onOpenSavedNote={isBusy ? noop : openSavedNote}
                onRemoveNote={isBusy ? noop : removeNote}
              />
            </div>

            {overlayMonth && (
              <div
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-white"
                style={overlayStyle}
              >
                <CalendarPageView
                  month={overlayMonth}
                  days={overlayDays}
                  range={emptyRange}
                  disabled
                  notes=""
                  notesKey=""
                  savedNotesList={[]}
                  notesMap={{}}
                  onRemoveNote={noop}
                />
              </div>
            )}
          </div>
        </article>
      </div>
    </motion.div>
  );
}
