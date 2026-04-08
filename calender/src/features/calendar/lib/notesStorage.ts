export const NOTES_STORAGE_KEY = "wall-calendar-notes";

export type NotesMap = Record<string, string>;

export function loadNotesFromStorage(): NotesMap {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as NotesMap) : {};
  } catch {
    return {};
  }
}

export function persistNotesToStorage(map: NotesMap): void {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota / private mode */
  }
}
