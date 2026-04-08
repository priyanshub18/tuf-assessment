import type { MonthAccent } from "../features/calendar/types/calendar";

export const MONTH_ACCENT: Record<number, MonthAccent> = {
  0: {
    primary: "bg-blue-600",
    light: "bg-blue-100",
    ring: "ring-blue-400",
    text: "text-white",
  },
  1: {
    primary: "bg-indigo-600",
    light: "bg-indigo-100",
    ring: "ring-indigo-400",
    text: "text-white",
  },
  2: {
    primary: "bg-pink-600",
    light: "bg-pink-100",
    ring: "ring-pink-400",
    text: "text-white",
  },
  3: {
    primary: "bg-emerald-600",
    light: "bg-emerald-100",
    ring: "ring-emerald-400",
    text: "text-white",
  },
  4: {
    primary: "bg-green-600",
    light: "bg-green-100",
    ring: "ring-green-400",
    text: "text-white",
  },
  5: {
    primary: "bg-amber-600",
    light: "bg-amber-100",
    ring: "ring-amber-400",
    text: "text-white",
  },
  6: {
    primary: "bg-cyan-600",
    light: "bg-cyan-100",
    ring: "ring-cyan-400",
    text: "text-white",
  },
  7: {
    primary: "bg-yellow-600",
    light: "bg-yellow-100",
    ring: "ring-yellow-400",
    text: "text-white",
  },
  8: {
    primary: "bg-orange-600",
    light: "bg-orange-100",
    ring: "ring-orange-400",
    text: "text-white",
  },
  9: {
    primary: "bg-red-600",
    light: "bg-red-100",
    ring: "ring-red-400",
    text: "text-white",
  },
  10: {
    primary: "bg-slate-600",
    light: "bg-slate-100",
    ring: "ring-slate-400",
    text: "text-white",
  },
  11: {
    primary: "bg-rose-600",
    light: "bg-rose-100",
    ring: "ring-rose-400",
    text: "text-white",
  },
};

/** RGB triplets aligned with each month’s ring accent (Tailwind ~400) for glass / glow effects */
export const MONTH_ACCENT_RGB: Record<
  number,
  readonly [number, number, number]
> = {
  0: [96, 165, 250],
  1: [129, 140, 248],
  2: [244, 114, 182],
  3: [52, 211, 153],
  4: [74, 222, 128],
  5: [251, 191, 36],
  6: [34, 211, 238],
  7: [250, 204, 21],
  8: [251, 146, 60],
  9: [248, 113, 113],
  10: [148, 163, 184],
  11: [251, 113, 133],
};

/** Optional Tailwind gradient tokens per month (reserved for theming). */
export const MONTH_GRADIENTS: Record<number, string> = {
  0: "from-sky-300 via-blue-200 to-slate-100",
  1: "from-indigo-300 via-purple-200 to-slate-100",
  2: "from-pink-300 via-rose-200 to-amber-100",
  3: "from-emerald-300 via-green-200 to-lime-100",
  4: "from-green-400 via-emerald-200 to-teal-100",
  5: "from-amber-300 via-orange-200 to-yellow-100",
  6: "from-cyan-300 via-sky-200 to-blue-100",
  7: "from-yellow-300 via-amber-200 to-orange-100",
  8: "from-orange-400 via-amber-300 to-yellow-100",
  9: "from-red-300 via-orange-200 to-amber-100",
  10: "from-slate-400 via-gray-300 to-stone-100",
  11: "from-red-400 via-rose-300 to-pink-100",
};
