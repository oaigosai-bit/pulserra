import React from "react";
import { Still } from "remotion";
import { formats } from "./theme/tokens";
import { CoverScene } from "./scenes/CoverScene";
import { SpeakerInsightScene } from "./scenes/SpeakerInsightScene";
import { FounderShowcaseScene } from "./scenes/FounderShowcaseScene";
import { cover, founderShowcase, speakerInsight } from "./content/copy";

/**
 * Phase 1: three static key frames for direction sign-off.
 * They become <Composition>s with motion once the direction is approved.
 */
export const RemotionRoot: React.FC = () => {
  const { width, height } = formats.story;
  return (
    <>
      <Still
        id="Cover"
        component={CoverScene}
        width={width}
        height={height}
        defaultProps={{ content: cover }}
      />
      <Still
        id="SpeakerInsight"
        component={SpeakerInsightScene}
        width={width}
        height={height}
        defaultProps={{ content: speakerInsight }}
      />
      <Still
        id="FounderShowcase"
        component={FounderShowcaseScene}
        width={width}
        height={height}
        defaultProps={{ content: founderShowcase }}
      />
    </>
  );
};
