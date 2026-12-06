import React from "react";
import type { Copy } from "../types";

/**
 * Review-only strip listing anything not yet approved. It sits below the
 * platform safe area and is switched off for publishing renders.
 */
export const ReviewNote: React.FC<{ show: boolean; items: Array<[string, Copy]> }> = ({
  show,
  items,
}) => {
  const open = items.filter(([, c]) => c.status !== "approved");
  if (!show || open.length === 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        padding: "18px 40px",
        background: "repeating-linear-gradient(135deg, #FFF4E8 0 14px, #FFFFFF 14px 28px)",
        borderTop: "2px dashed #F3780B",
        fontFamily: "ui-monospace, Menlo, monospace",
        fontSize: 19,
        lineHeight: 1.45,
        color: "#8A4A0F",
      }}
    >
      <div style={{ fontWeight: 700, letterSpacing: "0.06em" }}>REVIEW DRAFT · NOT FOR PUBLISHING</div>
      {open.map(([label, c]) => (
        <div key={label}>
          {label}: {c.status.toUpperCase()}
          {c.note ? ` · ${c.note}` : ""}
        </div>
      ))}
    </div>
  );
};
