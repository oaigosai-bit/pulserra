import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Box } from "../components/Page";
import { PhotoCard } from "../components/Photo";
import { Chip } from "../components/Chip";
import { Headline } from "../components/Type";
import { Attribution, QuoteBlock } from "../components/Quote";
import { PartnerLockup } from "../components/Brand";
import { color, grid, layout, motion, rule } from "../theme/tokens";
import type { Beat } from "../types";
import { EXIT_FRAMES, progress, REVEAL_FRAMES, rise } from "./motion";

/**
 * One beat on the shared key-frame grid. The photo wipes up inside the card,
 * then the type rises line by line and the orange rule draws in.
 */
export const BeatLayer: React.FC<{ beat: Beat; hold: number; first: boolean; last: boolean }> = ({
  beat,
  hold,
  first,
  last,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = layout.margin;
  const r = layout.radius.card;

  // Photo: first beat fades in, later beats wipe up over the previous photo.
  const reveal = first ? 1 : progress(f, 0, REVEAL_FRAMES);
  const photoOpacity = first ? progress(f, 0, 16) : 1;
  const zoom = 1 + motion.pushPerSecond * (f / fps);

  // Type timing, relative to the beat start.
  const t0 = first ? 10 : REVEAL_FRAMES - 6;
  const stagger = motion.textStaggerFrames + 1;
  const lineCount = beat.main.copy.text.split("\n").length;
  const ruleStart = t0 + lineCount * stagger + 6;
  const belowStart = ruleStart + 8;
  const exit = last ? 1 : interpolate(f, [hold - EXIT_FRAMES, hold], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <PhotoCard
        photo={beat.photo}
        {...grid.photo}
        zoom={zoom}
        radius={[r, r, r, r]}
        style={{
          opacity: photoOpacity,
          clipPath: `inset(${(1 - reveal) * 100}% 0 0 0 round ${r}px)`,
        }}
      >
        {beat.pill ? (
          <Box x={grid.pillInset} y={grid.pillInset} style={{ ...rise(progress(f, t0 - 4, 16), 12), opacity: progress(f, t0 - 4, 16) * exit }}>
            <Chip>{beat.pill}</Chip>
          </Box>
        ) : null}
      </PhotoCard>

      <AbsoluteFill style={{ opacity: exit }}>
        <Box x={m} y={grid.textTop} w={grid.photo.w}>
          {beat.main.kind === "headline" ? (
            <Headline
              text={beat.main.copy.text}
              scale="headline"
              lineStyle={(i) => rise(progress(f, t0 + i * stagger, 20))}
            />
          ) : (
            <QuoteBlock
              text={beat.main.copy.text}
              width={grid.photo.w}
              markStyle={rise(progress(f, t0, 18), 16)}
              textStyle={rise(progress(f, t0 + stagger, 22))}
            />
          )}
        </Box>

        <Box x={m} y={grid.ruleTop}>
          <div
            style={{
              width: rule.width * progress(f, ruleStart, 18),
              height: rule.height,
              background: color.orange,
            }}
          />
        </Box>

        <Box x={m} y={grid.belowRule} style={rise(progress(f, belowStart, 20), 18)}>
          {beat.below.kind === "lockup" ? (
            <PartnerLockup logoHeight={58} />
          ) : (
            <Attribution name={beat.below.name.text} org={beat.below.sub.text} />
          )}
        </Box>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
