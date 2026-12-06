import { staticFile } from "remotion";

/**
 * Brand files exported from the Finspire Figma file.
 * They live in public/assets/brand, which is not committed (client files).
 */
export const brandAssets = {
  wordmarkSlate: staticFile("assets/brand/finspire-wordmark-slate.svg"),
  wordmarkWhite: staticFile("assets/brand/finspire-wordmark.svg"),
  dtvColor: staticFile("assets/brand/dtv-color.png"),
  snbColor: staticFile("assets/brand/snb-color.png"),
} as const;

/** Aspect ratios of the logo files, used to size them by height. */
export const logoRatio = {
  wordmark: 434 / 59,
  dtv: 2258 / 908,
  snb: 1500 / 741,
} as const;
