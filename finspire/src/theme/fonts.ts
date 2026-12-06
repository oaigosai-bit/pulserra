import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** 42dot Sans (OFL) stands in for Neo Sans Std until a video licence is supplied. */
const weights = [300, 400, 500, 700] as const;

export const fontsReady = Promise.all(
  weights.map((weight) =>
    loadFont({
      family: "42dot Sans",
      url: staticFile(`fonts/42dot-sans-latin-${weight}-normal.woff2`),
      weight: String(weight),
      display: "block",
    }),
  ),
);
