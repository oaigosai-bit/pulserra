import React from "react";
import { KeyFrame } from "../components/KeyFrame";
import { Headline } from "../components/Type";
import { Attribution } from "../components/Quote";
import type { FounderShowcaseContent } from "../types";

/** Founders as the protagonists: no label on the photo, the moment speaks. */
export const FounderShowcaseScene: React.FC<{ content: FounderShowcaseContent }> = ({ content }) => (
  <KeyFrame
    photo={content.photo}
    text={<Headline text={content.headline.text} scale="headline" />}
    belowRule={<Attribution name={content.creditName.text} org={content.creditSub.text} />}
  />
);
