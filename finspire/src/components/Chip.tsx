import React from "react";
import { color, font, layout, type } from "../theme/tokens";

/** Small information pill placed on or beside a photograph. */
export const Chip: React.FC<{ children: React.ReactNode; tone?: "light" | "dark"; dot?: boolean }> = ({
  children,
  tone = "light",
  dot = true,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      height: 58,
      padding: "0 26px",
      borderRadius: layout.radius.chip,
      background: tone === "light" ? "rgba(255,255,255,0.94)" : color.slateDeep,
      color: tone === "light" ? color.ink : "#FFFFFF",
      fontSize: type.label.size,
      letterSpacing: type.label.tracking,
      fontWeight: font.weight.medium,
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {dot ? <span style={{ width: 10, height: 10, borderRadius: 5, background: color.orange }} /> : null}
    {children}
  </div>
);
