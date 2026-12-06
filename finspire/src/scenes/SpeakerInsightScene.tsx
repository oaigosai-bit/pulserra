import React from "react";
import { KeyFrame } from "../components/KeyFrame";
import { Attribution, QuoteBlock } from "../components/Quote";
import { grid } from "../theme/tokens";
import type { SpeakerInsightContent } from "../types";

/** Speaker as enabler: founders stay in the foreground of the photo. */
export const SpeakerInsightScene: React.FC<{ content: SpeakerInsightContent }> = ({ content }) => (
  <KeyFrame
    photo={content.photo}
    pill={content.pill}
    text={<QuoteBlock text={content.quote.text} width={grid.photo.w} />}
    belowRule={<Attribution name={content.speakerName.text} org={content.speakerOrg.text} />}
  />
);
