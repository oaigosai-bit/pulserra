import React from "react";
import { Img, staticFile } from "remotion";
import type { PhotoAsset } from "../types";

type Corners = [number, number, number, number];

/**
 * Original event photograph cropped to a frame around its focal point.
 * No filters, cut-outs or colour washes: the photo is shown as shot.
 */
export const PhotoCard: React.FC<{
  photo: PhotoAsset;
  x: number;
  y: number;
  w: number;
  h: number;
  /** 1 = cover-fit; above 1 crops tighter around the focal point */
  zoom?: number;
  /** top-left, top-right, bottom-right, bottom-left */
  radius?: Corners;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ photo, x, y, w, h, zoom = 1, radius = [0, 0, 0, 0], style, children }) => {
  const scale = Math.max(w / photo.width, h / photo.height) * zoom;
  const dw = photo.width * scale;
  const dh = photo.height * scale;
  const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
  const left = clamp(w / 2 - photo.focus.x * dw, w - dw);
  const top = clamp(h / 2 - photo.focus.y * dh, h - dh);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        overflow: "hidden",
        borderRadius: radius.map((r) => `${r}px`).join(" "),
        background: "#D9D4CF",
        ...style,
      }}
    >
      <Img
        src={staticFile(photo.src)}
        style={{ position: "absolute", left, top, width: dw, height: dh, maxWidth: "none" }}
      />
      {children}
    </div>
  );
};
