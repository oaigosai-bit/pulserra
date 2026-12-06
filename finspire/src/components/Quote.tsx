import React from "react";
import { color, font, type } from "../theme/tokens";

export const QuoteBlock: React.FC<{
  text: string;
  width: number;
  markStyle?: React.CSSProperties;
  textStyle?: React.CSSProperties;
}> = ({ text, width, markStyle, textStyle }) => (
  <div style={{ width, position: "relative" }}>
    <svg width={58} height={46} viewBox="0 0 100 80" style={{ display: "block", marginBottom: 24, ...markStyle }}>
      {[0, 56].map((dx) => (
        <path
          key={dx}
          transform={`translate(${dx} 0)`}
          d="M0 80V46C0 20 13 5 38 0l4 11C28 15 22 25 21 36h19v44z"
          fill={color.orange}
        />
      ))}
    </svg>
    <div
      style={{
        fontSize: type.quote.size,
        lineHeight: type.quote.lineHeight,
        letterSpacing: type.quote.tracking,
        fontWeight: font.weight.regular,
        color: color.ink,
        whiteSpace: "pre-line",
        ...textStyle,
      }}
    >
      {text}
    </div>
  </div>
);

/** Name and a second line, set under the shared orange rule. */
export const Attribution: React.FC<{ name: string; org: string }> = ({ name, org }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
    <div
      style={{
        fontSize: type.name.size,
        lineHeight: type.name.lineHeight,
        fontWeight: font.weight.medium,
        color: color.ink,
      }}
    >
      {name}
    </div>
    <div style={{ fontSize: type.meta.size, color: color.slate, fontWeight: font.weight.light }}>
      {org}
    </div>
  </div>
);
