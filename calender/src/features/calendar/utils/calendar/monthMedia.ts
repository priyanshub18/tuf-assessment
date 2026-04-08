/** January=0 … December=11 → picsum photo ID (permanent IDs). */
const MONTH_PHOTO_IDS: Record<number, number> = {
  0: 274,
  1: 336,
  2: 106,
  3: 15,
  4: 142,
  5: 65,
  6: 41,
  7: 39,
  8: 167,
  9: 119,
  10: 110,
  11: 59,
} as const;

export function getMonthImageUrl(month: number): string {
  const id = MONTH_PHOTO_IDS[month] ?? MONTH_PHOTO_IDS[0];
  return `https://picsum.photos/id/${id}/1400/500`;
}
