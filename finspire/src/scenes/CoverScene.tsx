import React from "react";
import { KeyFrame } from "../components/KeyFrame";
import { Headline } from "../components/Type";
import { PartnerLockup } from "../components/Brand";
import type { CoverContent } from "../types";

export const CoverScene: React.FC<{ content: CoverContent }> = ({ content }) => (
  <KeyFrame
    photo={content.photo}
    pill={content.pill}
    eyebrow={content.eyebrow}
    text={<Headline text={content.headline.text} scale="headline" />}
    belowRule={<PartnerLockup logoHeight={58} />}
  />
);
