import React from "react";
import { color, font, rule, type } from "../theme/tokens";

type Scale = keyof typeof type;

/**
 * Splits a trailing full stop or question mark so it can carry the orange
 * accent, the device used in every approved Finspire headline.
 */
const withAccentMark = (text: string) => {
  const m = text.match(/^([\s\S]*?)([.?!:]+)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span style={{ color: color.orange, fontWeight: font.weight.medium }}>{m[2]}</span>
    </>
  );
};

export const Headline: React.FC<{
  text: string;
  scale?: Scale;
  width?: number;
  weight?: number;
  colorOverride?: string;
  lineStyle?: (index: number) => React.CSSProperties;
}> = ({ text, scale = "headline", width, weight = font.weight.regular, colorOverride, lineStyle }) => {
  const t = type[scale];
  const lines = text.split("\n");
  return (
    <div
      style={{
        width,
        fontSize: t.size,
        lineHeight: t.lineHeight,
        letterSpacing: t.tracking,
        fontWeight: weight,
        color: colorOverride ?? color.ink,
      }}
    >
      {lines.map((line, i) => (
        <div key={i} style={lineStyle?.(i)}>{i === lines.length - 1 ? withAccentMark(line) : line}</div>
      ))}
    </div>
  );
};

export const Lead: React.FC<{ text: string; width?: number; tone?: string }> = ({
  text,
  width,
  tone = color.slate,
}) => (
  <div
    style={{
      width,
      fontSize: type.lead.size,
      lineHeight: type.lead.lineHeight,
      letterSpacing: type.lead.tracking,
      fontWeight: font.weight.light,
      color: tone,
      whiteSpace: "pre-line",
    }}
  >
    {text}
  </div>
);

export const Rule: React.FC<{ width?: number }> = ({ width = rule.width }) => (
  <div style={{ width, height: rule.height, background: color.orange }} />
);
