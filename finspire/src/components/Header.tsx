import React from "react";
import { layout } from "../theme/tokens";
import { Eyebrow, Wordmark } from "./Brand";

/** Wordmark left, cohort marker right, on the 150px header line from Figma. */
export const Header: React.FC<{ eyebrow: string; frameWidth?: number }> = ({
  eyebrow,
  frameWidth = 1080,
}) => (
  <div
    style={{
      position: "absolute",
      top: layout.headerTop,
      left: layout.margin,
      width: frameWidth - layout.margin * 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <Wordmark width={280} />
    <Eyebrow>{eyebrow}</Eyebrow>
  </div>
);
