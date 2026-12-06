import React from "react";
import { Img } from "remotion";
import { brandAssets, logoRatio } from "../theme/assets";
import { color, font, type } from "../theme/tokens";

export const Wordmark: React.FC<{ width?: number; tone?: "slate" | "white" }> = ({
  width = 300,
  tone = "slate",
}) => (
  <Img
    src={tone === "slate" ? brandAssets.wordmarkSlate : brandAssets.wordmarkWhite}
    style={{ width, height: width / logoRatio.wordmark, display: "block" }}
  />
);

/** "COHORT 01" style marker that sits opposite the wordmark. */
export const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontSize: type.label.size,
      letterSpacing: type.label.tracking,
      fontWeight: font.weight.medium,
      color: color.slate,
      textTransform: "uppercase",
      lineHeight: 1,
    }}
  >
    {children}
  </div>
);

/** Co-branding lockup as set in the approved launch post: DTV | SNB, full colour. */
export const PartnerLockup: React.FC<{ logoHeight?: number }> = ({ logoHeight = 64 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
    <div
      style={{
        fontSize: type.meta.size - 4,
        letterSpacing: "0.04em",
        color: color.ink,
        fontWeight: font.weight.regular,
      }}
    >
      POWERED BY:
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
      <Img
        src={brandAssets.dtvColor}
        style={{ height: logoHeight, width: logoHeight * logoRatio.dtv }}
      />
      <div style={{ width: 2, height: logoHeight * 0.9, background: color.hairline }} />
      <Img
        src={brandAssets.snbColor}
        style={{ height: logoHeight * 0.92, width: logoHeight * 0.92 * logoRatio.snb }}
      />
    </div>
  </div>
);
