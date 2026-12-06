import React from "react";
import { AbsoluteFill } from "remotion";
import { color, font } from "../theme/tokens";
import "../theme/fonts";

/** Paper ground used by every Finspire frame: white into a warm off-white. */
export const Page: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, ${color.paper} 0%, ${color.paper} 45%, ${color.paperWarm} 100%)`,
      fontFamily: font.family,
      color: color.ink,
      fontFeatureSettings: '"kern", "liga"',
      WebkitFontSmoothing: "antialiased",
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Absolute-positioned block on the 1080-wide grid. */
export const Box: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
    {children}
  </div>
);
