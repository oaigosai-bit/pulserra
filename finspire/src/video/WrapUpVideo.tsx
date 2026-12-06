import React from "react";
import { Sequence } from "remotion";
import { Page } from "../components/Page";
import { Header } from "../components/Header";
import type { Beat } from "../types";
import { BeatLayer } from "./BeatLayer";
import { REVEAL_FRAMES } from "./motion";

export const beatFrames = (beat: Beat, fps: number) => Math.round(beat.seconds * fps);

export const totalFrames = (beats: Beat[], fps: number) =>
  beats.reduce((sum, b) => sum + beatFrames(b, fps), 0);

/**
 * Finspire Day 1 & 2 wrap-up. The header and photo card stay fixed for the
 * whole film; only the photograph and the type change from beat to beat.
 */
export const WrapUpVideo: React.FC<{ beats: Beat[]; fps: number }> = ({ beats, fps }) => {
  let from = 0;
  return (
    <Page>
      <Header eyebrow="Cohort 01" />
      {beats.map((beat, i) => {
        const hold = beatFrames(beat, fps);
        const last = i === beats.length - 1;
        const start = from;
        from += hold;
        return (
          <Sequence
            key={beat.id}
            name={beat.id}
            from={start}
            durationInFrames={last ? hold : hold + REVEAL_FRAMES}
          >
            <BeatLayer beat={beat} hold={hold} first={i === 0} last={last} />
          </Sequence>
        );
      })}
    </Page>
  );
};
