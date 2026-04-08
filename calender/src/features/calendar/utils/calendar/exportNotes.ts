import {
  eachDayOfInterval,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import type { NotesMap } from "../../lib/notesStorage";
import {
  dateRangeFromNotesKey,
  formatNotesKeyLabel,
  notesKeyTouchesMonth,
} from "./notesKey";
import { formatLocalYmd, formatMonthYear } from "./formatting";
import { normalizeRange } from "./rangeSelection";
import { weekAnchorDate } from "./noteIndicators";

const WEEK_OPTS = { weekStartsOn: 0 as const };

function escapeIcsText(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function ymdToIcsDate(ymd: string): string {
  return ymd.replace(/-/g, "");
}

/** Plain-text lines for the week containing `anchor` (Sun–Sat, matches grid). */
export function buildWeekText(
  visibleMonth: Date,
  selectedStart: Date | null,
  allNotes: NotesMap,
): string {
  const anchor = weekAnchorDate(visibleMonth, selectedStart);
  const start = startOfWeek(anchor, WEEK_OPTS);
  const end = endOfWeek(anchor, WEEK_OPTS);
  const lines: string[] = [
    `Week of ${format(start, "MMM d")} – ${format(end, "MMM d, yyyy")}`,
    "",
  ];

  for (const day of eachDayOfInterval({ start, end })) {
    const ymd = formatLocalYmd(day);
    const header = format(day, "EEE MMM d");
    const chunks: string[] = [];

    for (const [key, text] of Object.entries(allNotes)) {
      if (typeof text !== "string" || !text.trim()) continue;
      if (key.startsWith("date:") && key === `date:${ymd}`) {
        chunks.push(text.trim());
      } else if (key.startsWith("range:")) {
        const r = dateRangeFromNotesKey(key);
        if (!r?.start || !r.end) continue;
        const { start: a, end: b } = normalizeRange(r.start, r.end);
        if (
          isWithinInterval(day, {
            start: startOfDay(a),
            end: endOfDay(b),
          })
        ) {
          chunks.push(`[${formatNotesKeyLabel(key)}] ${text.trim()}`);
        }
      } else if (key.startsWith("month:")) {
        const r = dateRangeFromNotesKey(key);
        if (r?.start && isSameMonth(day, r.start)) {
          chunks.push(`[Month] ${text.trim()}`);
        }
      }
    }

    lines.push(chunks.length ? `${header}: ${chunks.join(" | ")}` : `${header}: —`);
  }

  return lines.join("\n");
}

/** All non-empty notes that touch `visibleMonth`, sorted for reading. */
export function buildMonthNotesTxt(visibleMonth: Date, allNotes: NotesMap): string {
  const title = formatMonthYear(visibleMonth);
  const entries = Object.entries(allNotes)
    .filter(([, v]) => typeof v === "string" && v.trim().length > 0)
    .filter(([k]) => notesKeyTouchesMonth(k, visibleMonth))
    .map(([key, text]) => ({
      key,
      label: formatNotesKeyLabel(key),
      text: text.trim(),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

  if (entries.length === 0) return `${title}\n\n(no saved notes for this month)\n`;

  const body = entries.map((e) => `${e.label}\n${e.text}\n`).join("\n---\n\n");
  return `${title}\n\n${body}`;
}

/** iCalendar 2.0 with all-day VEVENTs for date and range keys touching the month. */
export function buildMonthIcs(visibleMonth: Date, allNotes: NotesMap): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wall Calendar//EN",
    "CALSCALE:GREGORIAN",
  ];

  for (const [key, text] of Object.entries(allNotes)) {
    if (typeof text !== "string" || !text.trim()) continue;
    if (!notesKeyTouchesMonth(key, visibleMonth)) continue;

    const summary = escapeIcsText(text.trim().slice(0, 200));
    const uid = `wall-cal-${key.replace(/[^a-zA-Z0-9-]/g, "-")}@local`;

    if (key.startsWith("date:")) {
      const ymd = key.slice(5);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) continue;
      const d = ymdToIcsDate(ymd);
      lines.push("BEGIN:VEVENT", `UID:${uid}`, `DTSTAMP:${formatIcsUtc(new Date())}`);
      lines.push(`DTSTART;VALUE=DATE:${d}`);
      lines.push(`DTEND;VALUE=DATE:${nextDayIcsYmd(ymd)}`);
      lines.push(`SUMMARY:${summary}`);
      lines.push("END:VEVENT");
      continue;
    }

    if (key.startsWith("range:")) {
      const r = dateRangeFromNotesKey(key);
      if (!r?.start || !r.end) continue;
      const { start, end } = normalizeRange(r.start, r.end);
      const startYmd = formatLocalYmd(start);
      const endYmd = formatLocalYmd(end);
      lines.push("BEGIN:VEVENT", `UID:${uid}`, `DTSTAMP:${formatIcsUtc(new Date())}`);
      lines.push(`DTSTART;VALUE=DATE:${ymdToIcsDate(startYmd)}`);
      lines.push(`DTEND;VALUE=DATE:${nextDayIcsYmd(endYmd)}`);
      lines.push(`SUMMARY:${summary}`);
      lines.push("END:VEVENT");
      continue;
    }

    if (key.startsWith("month:")) {
      const r = dateRangeFromNotesKey(key);
      if (!r?.start) continue;
      const m0 = startOfMonth(r.start);
      const m1 = endOfMonth(r.start);
      const startYmd = formatLocalYmd(m0);
      const endYmd = formatLocalYmd(m1);
      lines.push("BEGIN:VEVENT", `UID:${uid}`, `DTSTAMP:${formatIcsUtc(new Date())}`);
      lines.push(`DTSTART;VALUE=DATE:${ymdToIcsDate(startYmd)}`);
      lines.push(`DTEND;VALUE=DATE:${nextDayIcsYmd(endYmd)}`);
      lines.push(`SUMMARY:${summary}`);
      lines.push("END:VEVENT");
    }
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

function nextDayIcsYmd(ymd: string): string {
  const [y, mo, d] = ymd.split("-").map(Number);
  if (y == null || mo == null || d == null) return ymdToIcsDate(ymd);
  const next = new Date(y, mo - 1, d + 1);
  return format(next, "yyyyMMdd");
}

function formatIcsUtc(d: Date): string {
  return `${d.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
}

export function downloadTextFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
