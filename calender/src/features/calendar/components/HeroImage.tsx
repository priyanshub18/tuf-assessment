import { memo } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { MONTH_ACCENT_RGB } from "../../../constants/calendarTheme";
import { getMonthImageUrl } from "../utils/calendar/index";
import { formatMonthYear } from "../utils/calendar/index";
import { getQuoteForMonth } from "../../../constants/heroQuotes";

export interface HeroImageProps {
  currentMonth: Date;
}

function HeroImage({ currentMonth }: HeroImageProps) {
  const month = currentMonth.getMonth();
  const [r, g, b] = MONTH_ACCENT_RGB[month] ?? MONTH_ACCENT_RGB[0];
  const imageUrl = getMonthImageUrl(month);
  const monthKey = format(currentMonth, "yyyy-MM");
  const { text: quoteText, author: quoteAuthor } = getQuoteForMonth(currentMonth);

  return (
    <div
      className="relative w-full overflow-hidden rounded-t-lg"
      style={{ aspectRatio: "3 / 1", minHeight: "168px" }}
      role="img"
      aria-label={`${formatMonthYear(currentMonth)} scenic photo`}
    >
      <motion.img
        key={monthKey}
        src={imageUrl}
        alt={`Scenic image for ${formatMonthYear(currentMonth)}`}
        initial={{ opacity: 0.92, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-black/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.15)]"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(${r},${g},${b},0.95) 50%, transparent 100%)`,
        }}
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 pt-20 sm:px-8 sm:pb-5 sm:pt-24">
        <div className="max-w-2xl">
          <p className="text-[10px] font-medium tracking-[0.22em] text-white/75 uppercase sm:text-[11px]">
            {format(currentMonth, "yyyy")}
          </p>
          <h2 className="font-display mt-0.5 text-3xl font-semibold tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {format(currentMonth, "MMMM")}
          </h2>
          <motion.p
            key={monthKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-2.5 max-w-xl border-l-2 border-white/35 pl-3 text-[11px] font-normal leading-relaxed text-white/95 sm:text-xs"
          >
            <span className="italic opacity-95">{quoteText}</span>
            <span className="mt-1.5 block text-[10px] not-italic tracking-wide text-white/80">
              — {quoteAuthor}
            </span>
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export default memo(HeroImage);
