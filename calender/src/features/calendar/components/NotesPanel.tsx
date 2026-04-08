import { memo, useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  StickyNote,
  X,
  Calendar,
  Trash2,
  FileDown,
  FileText,
  Printer,
  CalendarRange,
} from "lucide-react";
import {
  formatMonthYear,
  formatRangeLabel,
  formatNotesKeyDateSubtitle,
  buildWeekText,
  buildMonthNotesTxt,
  buildMonthIcs,
  downloadTextFile,
  copyTextToClipboard,
} from "../utils/calendar/index";
import type { DateRange, SavedNoteItem } from "../types/calendar";
import type { NotesMap } from "../lib/notesStorage";

export interface NotesPanelProps {
  className?: string;
  visibleMonth: Date;
  selectedRange: DateRange;
  activeNotesKey: string;
  savedNotesList: SavedNoteItem[];
  notesMap: NotesMap;
  notes: string;
  onNotesChange: (value: string) => void;
  onClearSelection: () => void;
  onOpenSavedNote: (key: string) => void;
  onRemoveNote: (key: string) => void;
}

function NotesPanel({
  className,
  visibleMonth,
  selectedRange,
  activeNotesKey,
  savedNotesList,
  notesMap,
  notes,
  onNotesChange,
  onClearSelection,
  onOpenSavedNote,
  onRemoveNote,
}: NotesPanelProps) {
  const [exportHint, setExportHint] = useState<string | null>(null);
  const hasSelection = selectedRange.start !== null;
  const rangeLabel = formatRangeLabel(selectedRange);
  const monthTitle = formatMonthYear(visibleMonth);
  const monthSlug = format(visibleMonth, "yyyy-MM");

  useEffect(() => {
    if (!exportHint) return;
    const t = window.setTimeout(() => setExportHint(null), 2200);
    return () => window.clearTimeout(t);
  }, [exportHint]);

  const handleCopyWeek = useCallback(async () => {
    const text = buildWeekText(visibleMonth, selectedRange.start, notesMap);
    const ok = await copyTextToClipboard(text);
    setExportHint(ok ? "Week copied to clipboard" : "Clipboard unavailable");
  }, [visibleMonth, selectedRange.start, notesMap]);

  const handleDownloadTxt = useCallback(() => {
    const body = buildMonthNotesTxt(visibleMonth, notesMap);
    downloadTextFile(`calendar-notes-${monthSlug}.txt`, body, "text/plain;charset=utf-8");
    setExportHint("Downloaded .txt");
  }, [visibleMonth, notesMap, monthSlug]);

  const handleDownloadIcs = useCallback(() => {
    const body = buildMonthIcs(visibleMonth, notesMap);
    downloadTextFile(`calendar-${monthSlug}.ics`, body, "text/calendar;charset=utf-8");
    setExportHint("Downloaded .ics");
  }, [visibleMonth, notesMap, monthSlug]);

  const handlePrintMonth = useCallback(() => {
    window.print();
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => onNotesChange(e.target.value),
    [onNotesChange],
  );

  const handleRemoveClick = useCallback(
    (e: React.MouseEvent, key: string) => {
      e.stopPropagation();
      onRemoveNote(key);
    },
    [onRemoveNote],
  );

  const canRemoveCurrent = notes.trim().length > 0 && activeNotesKey.length > 0;

  return (
    <aside
      className={clsx(
        "wall-calendar-notes-panel flex min-h-0 flex-col border-t border-gray-200/60 bg-amber-50/20 lg:h-full lg:border-t-0 lg:border-l lg:border-gray-200/60 print:border-gray-300 print:bg-white",
        className,
      )}
      aria-label="Notes panel"
    >
      <div className="flex shrink-0 flex-col gap-0.5 border-b border-gray-200/50 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <StickyNote className="h-5 w-5 shrink-0 text-amber-500" strokeWidth={2} />
          <span className="text-lg font-bold tracking-tight text-gray-900">Notes</span>
        </div>
      </div>

      <div className="flex max-h-[min(220px,30vh)] shrink-0 flex-col border-b border-gray-200/50 print:max-h-none">
        <p className="px-5 pt-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          This month
        </p>
        {savedNotesList.length === 0 ? (
          <p className="px-5 pb-4 pt-2 text-[12px] text-gray-400">No saved notes for {monthTitle}.</p>
        ) : (
          <ul className="mt-1.5 space-y-1.5 overflow-y-auto px-3 pb-3" role="list">
            {savedNotesList.map((item) => {
              const isActive = item.key === activeNotesKey;
              const dateLine = formatNotesKeyDateSubtitle(item.key);
              return (
                <li key={item.key} className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => onOpenSavedNote(item.key)}
                    className={`min-w-0 flex-1 rounded-md border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${isActive
                      ? "border-amber-300 bg-amber-100/80 shadow-sm"
                      : "border-transparent bg-white/60 hover:bg-white hover:shadow-sm"
                      }`}
                  >
                    <p className="line-clamp-2 text-sm font-semibold leading-snug text-gray-900">
                      {item.preview}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] leading-none text-gray-400">
                      <Calendar className="h-2.5 w-2.5 shrink-0 opacity-80" />
                      <span className="truncate">{dateLine}</span>
                    </p>
                  </button>
                  <button
                    type="button"
                    title="Remove note"
                    aria-label={`Remove note for ${dateLine}`}
                    onClick={(e) => handleRemoveClick(e, item.key)}
                    className="shrink-0 self-start rounded-md p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={2} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="shrink-0 border-b border-gray-200/50 px-5 py-3 print:hidden">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Export &amp; print
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyWeek}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200/90 bg-white px-2.5 py-1.5 text-[11px] font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <CalendarRange className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            Copy week
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200/90 bg-white px-2.5 py-1.5 text-[11px] font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            Month .txt
          </button>
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200/90 bg-white px-2.5 py-1.5 text-[11px] font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <FileDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            Month .ics
          </button>
          <button
            type="button"
            onClick={handlePrintMonth}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200/90 bg-white px-2.5 py-1.5 text-[11px] font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            Print month
          </button>
        </div>
        {exportHint && (
          <p className="mt-2 text-[11px] text-amber-800/90" role="status">
            {exportHint}
          </p>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={rangeLabel}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.18 }}
          className="flex shrink-0 items-center gap-2 border-b border-gray-200/50 px-5 py-2.5"
        >
          <Calendar className="h-3.5 w-3.5 shrink-0 text-gray-400" />
          <span className="flex-1 truncate text-xs text-gray-500">
            {hasSelection ? (
              <>
                Editing: <span className="font-medium text-gray-700">{rangeLabel}</span>
              </>
            ) : (
              "Month note — or pick a date on the calendar"
            )}
          </span>
          {hasSelection && (
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={onClearSelection}
              className="rounded-full p-0.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 focus-visible:ring-2 focus-visible:ring-blue-400"
              aria-label="Clear date selection"
            >
              <X className="h-3.5 w-3.5" />
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden p-4 sm:p-5">
        <div
          className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-gray-200 bg-white/90 shadow-inner lg:min-h-[140px]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 27px, #e5e7eb 27px, #e5e7eb 28px)",
            backgroundPosition: "0 8px",
          }}
        >
          <textarea
            value={notes}
            onChange={handleChange}
            placeholder="Write your notes here..."
            className="min-h-[140px] w-full max-h-[min(288px,48vh)] flex-none resize-none overflow-y-auto overscroll-y-contain bg-transparent px-3.5 py-3 text-sm leading-7 text-gray-700 [scrollbar-gutter:stable] placeholder:text-gray-400 focus:outline-none lg:max-h-none lg:min-h-0 lg:flex-1 print:max-h-none print:min-h-48 print:flex-none print:overflow-visible"
            aria-label={hasSelection ? `Notes for ${rangeLabel}` : "Notes"}
          />
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-0.5">
          <p className="text-[11px] text-gray-400">
            {notes.length > 0 ? `${notes.length} chars` : "Auto-saved"}
          </p>
          <div className="flex items-center gap-3">
            {canRemoveCurrent && (
              <button
                type="button"
                onClick={() => onRemoveNote(activeNotesKey)}
                className="text-[11px] font-medium text-red-600/90 hover:text-red-700 hover:underline"
              >
                Remove note
              </button>
            )}
            {notes.length > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="h-1.5 w-1.5 rounded-full bg-green-400"
                aria-label="Saved"
              />
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default memo(NotesPanel);
