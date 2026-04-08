import type { CSSProperties } from "react";
import type { FlipDirection } from "../types/calendar";

export function getOverlayFlipStyle(
  flipDirection: FlipDirection,
  flipStarted: boolean,
  flipDurationSeconds: number,
): CSSProperties {
  const overlayRotateX = flipStarted ? "rotateX(180deg)" : "rotateX(0deg)";
  const overlayOpacity = flipStarted ? 0 : 1;
  const transition =
    flipDirection === -1
      ? `transform ${flipDurationSeconds}s cubic-bezier(0.32,0.72,0.37,0.97), opacity ${flipDurationSeconds}s ease-out`
      : `transform ${flipDurationSeconds}s cubic-bezier(0.32,0.72,0.37,0.97), opacity ${flipDurationSeconds * 0.3}s ${flipDurationSeconds * 0.55}s ease-out`;

  return {
    transformOrigin: "center top",
    backfaceVisibility: "hidden",
    transform: overlayRotateX,
    opacity: overlayOpacity,
    transition,
  };
}
