import type { DaySelectionState, MonthAccent } from "../types/calendar";

export function selectionClasses(
  state: DaySelectionState,
  isToday: boolean,
  inMonth: boolean,
  accent: MonthAccent,
): string {
  if (!inMonth) {
    if (state === "inRange" || state === "hoverPreview")
      return "bg-gray-50 text-gray-400";
    return "text-gray-300 cursor-default";
  }

  switch (state) {
    case "start":
    case "end":
      return `${accent.primary} ${accent.text} shadow-md`;
    case "inRange":
      return `${accent.light} text-gray-800`;
    case "hoverPreview":
      return `${accent.light}/50 text-gray-600`;
    default:
      return isToday
        ? "ring-2 ring-inset ring-blue-500 font-bold text-blue-700"
        : "text-gray-700 hover:bg-gray-100";
  }
}

export function shapeClasses(state: DaySelectionState): string {
  if (state === "start" || state === "end") return "rounded-full";
  if (state === "inRange" || state === "hoverPreview") return "rounded-sm";
  return "rounded-full";
}

export function bandClasses(
  state: DaySelectionState,
  accent: MonthAccent,
): string | null {
  if (state === "start") return `${accent.light} rounded-l-full`;
  if (state === "end") return `${accent.light} rounded-r-full`;
  if (state === "inRange") return accent.light;
  if (state === "hoverPreview") return `${accent.light}/30`;
  return null;
}
