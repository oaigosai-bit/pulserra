import React from "react";
import { color, font, type } from "../theme/tokens";
import { Rule } from "./Type";

export const QuoteBlock: React.FC<{ text: string; width: number }> = ({ text, width }) => (
  <div style={{ width, position: "relative" }}>
    <svg width={74} height={58} viewBox="0 0 100 80" style={{ display: "block", marginBottom: 34 }}>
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
      }}
    >
      {text}
    </div>
  </div>
);

export const Attribution: React.FC<{ name: string; org: string }> = ({ name, org }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
    <Rule width={56} />
    <div
      style={{
        fontSize: type.name.size,
        lineHeight: type.name.lineHeight,
        fontWeight: font.weight.medium,
        color: color.ink,
        marginTop: 8,
      }}
    >
      {name}
    </div>
    <div style={{ fontSize: type.meta.size, color: color.slate, fontWeight: font.weight.light }}>
      {org}
    </div>
  </div>
);
