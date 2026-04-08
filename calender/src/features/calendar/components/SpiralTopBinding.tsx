import { memo, useId, useMemo } from "react";

/**
 * Spiral / coil binding along the top of the calendar card (left → right),
 * like a wall calendar or spiral-bound pad.
 */
function SpiralTopBinding() {
  const rawId = useId().replace(/:/g, "");
  const gradId = `spiral-metal-${rawId}`;
  const shadowFilterId = `spiral-drop-${rawId}`;
  const highlightGradId = `spiral-hi-${rawId}`;

  const coilPath = useMemo(() => {
    const w = 1000;
    const loops = 46;
    const period = w / loops;
    const cy = 24;
    const amp = 12;
    let d = `M 0 ${cy}`;
    for (let i = 0; i < loops; i++) {
      const x1 = (i + 1) * period;
      const xm = i * period + period / 2;
      d += ` Q ${xm} ${cy - amp} ${x1} ${cy}`;
    }
    return d;
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-x-[0.5%] top-[-18px] z-20 h-[34px] print:hidden sm:top-[-22px] sm:h-[42px] md:h-[46px]"
      aria-hidden
    >
      <svg className="h-full w-full overflow-visible" viewBox="0 0 1000 40" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f5f5f5" />
            <stop offset="35%" stopColor="#ffffff" />
            <stop offset="52%" stopColor="#b8b8b8" />
            <stop offset="100%" stopColor="#5c5c5c" />
          </linearGradient>
          <linearGradient id={highlightGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="15%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="85%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
          </linearGradient>
          <filter
            id={shadowFilterId}
            x="-20%"
            y="-40%"
            width="140%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.4" />
            <feDropShadow dx="0" dy="1" stdDeviation="0.8" floodColor="#000000" floodOpacity="0.25" />
          </filter>
        </defs>

        <g transform="translate(0 3.2)">
          <path
            d={coilPath}
            fill="none"
            stroke="#1a1a1a"
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.2}
          />
        </g>

        <g filter={`url(#${shadowFilterId})`}>
          <path
            d={coilPath}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g transform="translate(0 -1.8)">
          <path
            d={coilPath}
            fill="none"
            stroke={`url(#${highlightGradId})`}
            strokeWidth={2.1}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.88}
          />
        </g>
      </svg>
    </div>
  );
}

export default memo(SpiralTopBinding);
