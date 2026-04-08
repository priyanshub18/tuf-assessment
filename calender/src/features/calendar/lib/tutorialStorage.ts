export const TUTORIAL_DISMISSED_KEY = "wall-calendar-tutorial-dismissed";

export function isTutorialDismissed(): boolean {
  try {
    return localStorage.getItem(TUTORIAL_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function setTutorialDismissed(): void {
  try {
    localStorage.setItem(TUTORIAL_DISMISSED_KEY, "1");
  } catch {
    /* ignore */
  }
}
