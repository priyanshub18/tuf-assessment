import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import {
  addMonths,
  subMonths,
  isSameDay,
  isBefore,
  startOfMonth,
} from "date-fns";
import { FLIP_MS } from "../../../constants/calendar";
import {
  getCalendarDays,
  normalizeRange,
  dateRangeFromNotesKey,
  formatNotesKeyLabel,
  formatLocalYmd,
  notesKeyTouchesMonth,
  sortTimestampForNotesKey,
} from "../utils/calendar/index";
import type {
  CalendarDay,
  DateRange,
  FlipDirection,
  SavedNoteItem,
  UseCalendarReturn,
} from "../types/calendar";
import {
  loadNotesFromStorage,
  persistNotesToStorage,
  type NotesMap,
} from "../lib/notesStorage";

export { FLIP_MS } from "../../../constants/calendar";
export type {
  SavedNoteItem,
  FlipDirection,
  UseCalendarReturn,
} from "../types/calendar";

export function useCalendar(): UseCalendarReturn {
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [overlayMonth, setOverlayMonth] = useState<Date | null>(null);
  const [flipStarted, setFlipStarted] = useState(false);
  const [flipDirection, setFlipDirection] = useState<FlipDirection>(0);
  const busy = useRef(false);

  const [selectedRange, setSelectedRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [allNotes, setAllNotes] = useState<NotesMap>(loadNotesFromStorage);

  useEffect(() => {
    persistNotesToStorage(allNotes);
  }, [allNotes]);

  const navigate = useCallback(
    (dir: 1 | -1, getNext: (d: Date) => Date) => {
      if (busy.current) return;
      busy.current = true;
      setFlipDirection(dir);

      if (dir === 1) {
        setCurrentMonth((old) => {
          setOverlayMonth(old);
          return getNext(old);
        });
        setFlipStarted(false);

        requestAnimationFrame(() =>
          requestAnimationFrame(() => setFlipStarted(true)),
        );
      } else {
        const newMonth = getNext(currentMonth);
        setOverlayMonth(newMonth);
        setFlipStarted(true);

        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setFlipStarted(false);
          }),
        );

        setTimeout(() => setCurrentMonth(newMonth), FLIP_MS - 50);
      }

      setTimeout(() => {
        setOverlayMonth(null);
        setFlipStarted(false);
        setFlipDirection(0);
        busy.current = false;
      }, FLIP_MS + 50);
    },
    [currentMonth],
  );

  const goToNextMonth = useCallback(
    () => navigate(1, (d) => addMonths(d, 1)),
    [navigate],
  );
  const goToPrevMonth = useCallback(
    () => navigate(-1, (d) => subMonths(d, 1)),
    [navigate],
  );
  const jumpToMonth = useCallback((monthStart: Date) => {
    busy.current = false;
    setOverlayMonth(null);
    setFlipStarted(false);
    setFlipDirection(0);
    setCurrentMonth(startOfMonth(monthStart));
  }, []);

  const goToToday = useCallback(() => {
    const today = new Date();
    jumpToMonth(today);
    setSelectedRange({ start: today, end: null });
  }, [jumpToMonth]);

  const calendarDays = useMemo(
    () => getCalendarDays(currentMonth),
    [currentMonth],
  );
  const overlayDays = useMemo(
    (): CalendarDay[] => (overlayMonth ? getCalendarDays(overlayMonth) : []),
    [overlayMonth],
  );

  const handleDayClick = useCallback((date: Date) => {
    setSelectedRange((prev) => {
      if (!prev.start) return { start: date, end: null };
      if (!prev.end) {
        if (isSameDay(date, prev.start)) return { start: date, end: date };
        return isBefore(date, prev.start)
          ? { start: date, end: prev.start }
          : { start: prev.start, end: date };
      }
      return { start: date, end: null };
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedRange({ start: null, end: null });
    setHoveredDate(null);
  }, []);

  const notesKey = useMemo(() => {
    if (selectedRange.start && selectedRange.end) {
      const { start, end } = normalizeRange(
        selectedRange.start,
        selectedRange.end,
      );
      return `range:${formatLocalYmd(start)}:${formatLocalYmd(end)}`;
    }
    if (selectedRange.start)
      return `date:${formatLocalYmd(selectedRange.start)}`;
    return `month:${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}`;
  }, [selectedRange, currentMonth]);

  const notes = allNotes[notesKey] ?? "";
  const setNotes = useCallback(
    (v: string) => setAllNotes((prev) => ({ ...prev, [notesKey]: v })),
    [notesKey],
  );

  const savedNotesList = useMemo((): SavedNoteItem[] => {
    return Object.entries(allNotes)
      .filter(([, text]) => typeof text === "string" && text.trim().length > 0)
      .filter(([key]) => notesKeyTouchesMonth(key, currentMonth))
      .map(([key, text]) => {
        const trimmed = text.trim();
        const preview =
          trimmed.length <= 100 ? trimmed : `${trimmed.slice(0, 97)}…`;
        return {
          key,
          label: formatNotesKeyLabel(key),
          preview,
        };
      })
      .sort(
        (a, b) =>
          sortTimestampForNotesKey(b.key) - sortTimestampForNotesKey(a.key),
      );
  }, [allNotes, currentMonth]);

  const openSavedNote = useCallback((key: string) => {
    setHoveredDate(null);
    if (key.startsWith("month:")) {
      const parsed = dateRangeFromNotesKey(key);
      if (parsed?.start) {
        setCurrentMonth(startOfMonth(parsed.start));
      }
      setSelectedRange({ start: null, end: null });
      return;
    }
    const parsed = dateRangeFromNotesKey(key);
    if (!parsed?.start) return;
    const focus = parsed.end ?? parsed.start;
    setCurrentMonth(startOfMonth(focus));
    if (parsed.end) {
      setSelectedRange({ start: parsed.start, end: parsed.end });
    } else {
      setSelectedRange({ start: parsed.start, end: null });
    }
  }, []);

  const removeNote = useCallback((key: string) => {
    setAllNotes((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  return {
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
    notesMap: allNotes,
    openSavedNote,
    removeNote,
  };
}
