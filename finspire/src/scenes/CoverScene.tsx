import React from "react";
import { Box, Page } from "../components/Page";
import { Header } from "../components/Header";
import { Headline, Lead, Rule } from "../components/Type";
import { PhotoCard } from "../components/Photo";
import { Chip } from "../components/Chip";
import { PartnerLockup } from "../components/Brand";
import { ReviewNote } from "../components/ReviewNote";
import { layout } from "../theme/tokens";
import type { CoverContent } from "../types";

const W = 1080;
const PHOTO_Y = 860;

export const CoverScene: React.FC<{ content: CoverContent; review?: boolean }> = ({
  content,
  review = true,
}) => {
  const m = layout.margin;
  return (
    <Page>
      <Header eyebrow={content.eyebrow} />

      <Box x={m} y={270}>
        <Headline text={content.headline.text} scale="display" width={W - m * 2} />
      </Box>
      <Box x={m} y={500}>
        <Lead text={content.lead.text} width={W - m * 2} />
      </Box>

      {/* Rule and co-branding under the headline, as in the approved launch post */}
      <Box x={m} y={640}>
        <Rule />
      </Box>
      <Box x={m} y={672}>
        <PartnerLockup logoHeight={66} />
      </Box>

      {/* Founders in the room: full height, bleeding off the right and bottom edges */}
      <PhotoCard
        photo={content.photo}
        x={m}
        y={PHOTO_Y}
        w={W - m}
        h={1920 - PHOTO_Y}
        radius={[layout.radius.card, 0, 0, 0]}
      >
        <Box x={40} y={40}>
          <Chip>{content.chip}</Chip>
        </Box>
      </PhotoCard>


      <ReviewNote show={review} items={[["Lead line", content.lead]]} />
    </Page>
  );
};
