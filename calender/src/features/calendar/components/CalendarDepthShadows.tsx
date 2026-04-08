import { memo } from "react";


function CalendarDepthShadows() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute left-[5%] right-[5%] top-3 bottom-[-14px] z-0 rounded-lg bg-linear-to-b from-neutral-300/95 to-neutral-400/85 print:hidden"
        style={{
          transform: "translateY(16px) translateZ(-24px) scale(0.94)",
          transformOrigin: "center top",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[3%] right-[3%] top-2 bottom-[-8px] z-0 rounded-lg bg-linear-to-b from-neutral-200/95 to-neutral-300/88 print:hidden"
        style={{
          transform: "translateY(9px) translateZ(-12px) scale(0.97)",
          transformOrigin: "center top",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[1%] right-[1%] top-1 bottom-[-3px] z-0 rounded-lg bg-linear-to-b from-neutral-100 to-neutral-200/95 print:hidden"
        style={{
          transform: "translateY(3px) translateZ(-4px) scale(0.992)",
          transformOrigin: "center top",
        }}
      />
    </>
  );
}

export default memo(CalendarDepthShadows);
