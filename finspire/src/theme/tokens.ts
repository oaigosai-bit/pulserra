/**
 * Finspire design tokens.
 *
 * Source: the approved Finspire launch and teaser frames in Figma
 * ("Launch - Finspire - En - Final", "Teaser - Finspire").
 * Every colour, size and spacing value used by a component comes from here.
 */

export const color = {
  /** Page grounds */
  paper: "#FFFFFF",
  paperWarm: "#F5EFEB",
  /** Text */
  ink: "#292929",
  slate: "#425665",
  slateDeep: "#304752",
  muted: "#7A8790",
  /** Accent: full stops, rules, small markers only */
  orange: "#FF8D28",
  orangeDeep: "#F3780B",
  /** Hairlines on paper */
  hairline: "rgba(66, 86, 101, 0.18)",
} as const;

export const font = {
  /**
   * Brand headline face is Neo Sans Std (licence for video not yet supplied).
   * 42dot Sans is used in the approved teaser and is open-licensed, so it
   * stands in until Neo Sans files and a licence are provided.
   */
  family: "'42dot Sans', 'Neo Sans Std', system-ui, sans-serif",
  weight: { light: 300, regular: 400, medium: 500, bold: 700 },
} as const;

/** Type scale for a 1080-wide frame. Letter spacing follows Figma (-3%). */
export const type = {
  display: { size: 96, lineHeight: 1.1, tracking: "-0.03em" },
  headline: { size: 84, lineHeight: 1.12, tracking: "-0.03em" },
  quote: { size: 60, lineHeight: 1.22, tracking: "-0.025em" },
  lead: { size: 36, lineHeight: 1.35, tracking: "-0.01em" },
  name: { size: 32, lineHeight: 1.2, tracking: "-0.01em" },
  meta: { size: 26, lineHeight: 1.3, tracking: "0" },
  label: { size: 22, lineHeight: 1, tracking: "0.08em" },
} as const;

/** Frame formats. 9:16 is the master; 4:5 is adapted from it later. */
export const formats = {
  story: { width: 1080, height: 1920 },
  feed: { width: 1080, height: 1350 },
} as const;

/** Layout grid for the 9:16 master. */
export const layout = {
  /** 116px at 1200 wide in Figma, scaled to 1080 */
  margin: 104,
  /** Wordmark baseline position from Figma frames */
  headerTop: 150,
  /** Keep text clear of platform UI (Stories / Reels) */
  safeTop: 250,
  safeBottom: 340,
  radius: { card: 36, chip: 999, panel: 28 },
  gap: { xs: 12, s: 20, m: 32, l: 56, xl: 88 },
} as const;

/**
 * Shared key-frame grid: every frame uses the same photo card and text lines,
 * so the three frames line up exactly when placed side by side.
 */
export const grid = {
  photo: { x: 104, y: 270, w: 872, h: 900 },
  /** First line of the text block under the photo */
  textTop: 1244,
  /** Orange rule line, identical on every frame */
  ruleTop: 1504,
  /** Content under the rule (lockup or attribution) */
  belowRule: 1536,
  /** Pill inset inside the photo card */
  pillInset: 32,
} as const;

export const rule = {
  /** Short orange rule used under headlines in the approved frames */
  width: 84,
  height: 6,
} as const;

/** Motion values for phase 2 (approved stills first, motion after). */
export const motion = {
  fps: 30,
  /** Slow push on photography, never faster than this per second */
  pushPerSecond: 0.012,
  easeOut: [0.16, 1, 0.3, 1] as const,
  textStaggerFrames: 4,
} as const;
