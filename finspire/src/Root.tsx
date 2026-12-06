import React from "react";
import { Composition, Still } from "remotion";
import { formats, motion } from "./theme/tokens";
import { totalFrames, WrapUpVideo } from "./video/WrapUpVideo";
import { beats } from "./content/video";
import { CoverScene } from "./scenes/CoverScene";
import { SpeakerInsightScene } from "./scenes/SpeakerInsightScene";
import { FounderShowcaseScene } from "./scenes/FounderShowcaseScene";
import { cover, founderShowcase, speakerInsight } from "./content/copy";

/**
 * WrapUp: the full 9:16 film. The three stills are the approved key frames.
 */
export const RemotionRoot: React.FC = () => {
  const { width, height } = formats.story;
  return (
    <>
      <Composition
        id="WrapUp"
        component={WrapUpVideo}
        width={width}
        height={height}
        fps={motion.fps}
        durationInFrames={totalFrames(beats, motion.fps)}
        defaultProps={{ beats, fps: motion.fps }}
      />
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
