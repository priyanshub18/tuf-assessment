import { memo, useMemo } from "react";
import HeroImage from "./HeroImage";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import { MONTH_ACCENT_RGB } from "../../../constants/calendarTheme";
import type { CalendarDay, DateRange, SavedNoteItem } from "../types/calendar";
import type { NotesMap } from "../lib/notesStorage";
import { buildNoteIndicatorSet } from "../utils/calendar/index";

export interface CalendarPageViewProps {
  month: Date;
  days: CalendarDay[];
  range: DateRange;
  hovered?: Date | null;
  disabled?: boolean;
  notes: string;
  notesKey: string;
  savedNotesList: SavedNoteItem[];
  onDaySelect?: (d: Date) => void;
  onDayHover?: (d: Date | null) => void;
  onPrev?: () => void;
  onNext?: () => void;
  onToday?: () => void;
  onJumpMonth?: (monthStart: Date) => void;
  miniPickerOpen?: boolean;
  onMiniPickerOpenChange?: (open: boolean) => void;
  notesMap?: NotesMap;
  onNotes?: (v: string) => void;
  onClear?: () => void;
  onOpenSavedNote?: (key: string) => void;
  onRemoveNote?: (key: string) => void;
}

/**
 * One “page” of the wall calendar: hero, header, grid, and notes sidebar.
 */
function CalendarPageView({
  month,
  days,
  range,
  hovered = null,
  onDaySelect = () => { },
  onDayHover = () => { },
  onPrev = () => { },
  onNext = () => { },
  onToday = () => { },
  onJumpMonth = () => { },
  miniPickerOpen = false,
  onMiniPickerOpenChange = () => { },
  notesMap = {},
  disabled = false,
  notes,
  notesKey,
  savedNotesList,
  onNotes = () => { },
  onClear = () => { },
  onOpenSavedNote = () => { },
  onRemoveNote = () => { },
}: CalendarPageViewProps) {
  const [ar, ag, ab] = MONTH_ACCENT_RGB[month.getMonth()] ?? MONTH_ACCENT_RGB[0];

  const daysWithNoteKeys = useMemo(
    () => buildNoteIndicatorSet(days.map((d) => d.key), notesMap),
    [days, notesMap],
  );

  return (
    <>
      <div className="print:hidden">
        <HeroImage currentMonth={month} />
      </div>
      <div className="grid min-h-0 grid-cols-1 grid-rows-[auto_auto_1fr] lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px] lg:grid-rows-[auto_auto_1fr]">
        <div
          className="col-span-full h-1 shrink-0 lg:h-1.5"
          style={{ backgroundColor: `rgba(${ar},${ag},${ab},0.92)` }}
          aria-hidden
        />
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <CalendarHeader
            currentMonth={month}
            onPrevMonth={onPrev}
            onNextMonth={onNext}
            onToday={onToday}
            onJumpMonth={onJumpMonth}
            miniPickerOpen={miniPickerOpen}
            onMiniPickerOpenChange={onMiniPickerOpenChange}
            disabled={disabled}
          />
        </div>
        <div className="min-h-0 min-w-0 lg:col-start-1 lg:row-start-3">
          <CalendarGrid
            currentMonth={month}
            calendarDays={days}
            daysWithNoteKeys={daysWithNoteKeys}
            selectedRange={range}
            hoveredDate={hovered}
            onDaySelect={onDaySelect}
            onDayHover={onDayHover}
          />
        </div>
        <NotesPanel
          className="min-h-0 lg:col-start-2 lg:row-span-2 lg:row-start-2"
          visibleMonth={month}
          selectedRange={range}
          activeNotesKey={notesKey}
          savedNotesList={savedNotesList}
          notesMap={notesMap}
          notes={notes}
          onNotesChange={onNotes}
          onClearSelection={onClear}
          onOpenSavedNote={onOpenSavedNote}
          onRemoveNote={onRemoveNote}
        />
      </div>
    </>
  );
}

export default memo(CalendarPageView);
