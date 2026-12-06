import { Easing, interpolate } from "remotion";
import { motion } from "../theme/tokens";

const ease = Easing.bezier(...motion.easeOut);

/** 0 → 1 over `length` frames starting at `delay`, eased, clamped. */
export const progress = (frame: number, delay: number, length: number) =>
  interpolate(frame, [delay, delay + length], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Opacity and a short upward drift for type entering the frame. */
export const rise = (p: number, distance = 28): React.CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * distance}px)`,
});

/** Frames each new photo takes to wipe up inside the card. */
export const REVEAL_FRAMES = 22;
/** Frames the outgoing type takes to fade before the next beat. */
export const EXIT_FRAMES = 12;
