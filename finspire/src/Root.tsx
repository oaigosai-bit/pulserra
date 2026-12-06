import React from "react";
import { Still } from "remotion";
import { formats } from "./theme/tokens";
import { CoverScene } from "./scenes/CoverScene";
import { SpeakerInsightScene } from "./scenes/SpeakerInsightScene";
import { FounderWorkshopScene } from "./scenes/FounderWorkshopScene";
import { cover, founderWorkshop, speakerInsight } from "./content/copy";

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
        defaultProps={{ content: cover, review: true }}
      />
      <Still
        id="SpeakerInsight"
        component={SpeakerInsightScene}
        width={width}
        height={height}
        defaultProps={{ content: speakerInsight, review: true }}
      />
      <Still
        id="FounderWorkshop"
        component={FounderWorkshopScene}
        width={width}
        height={height}
        defaultProps={{ content: founderWorkshop, review: true }}
      />
    </>
  );
};
