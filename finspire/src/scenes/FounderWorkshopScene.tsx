import React from "react";
import { Box, Page } from "../components/Page";
import { Header } from "../components/Header";
import { PhotoCard } from "../components/Photo";
import { Chip } from "../components/Chip";
import { Headline, Lead, Rule } from "../components/Type";
import { ReviewNote } from "../components/ReviewNote";
import { layout } from "../theme/tokens";
import type { FounderWorkshopContent } from "../types";

const W = 1080;

/** Founders are the subject: the largest photo crop in the set, question-led type. */
export const FounderWorkshopScene: React.FC<{ content: FounderWorkshopContent; review?: boolean }> = ({
  content,
  review = true,
}) => {
  const m = layout.margin;
  return (
    <Page>
      <Header eyebrow="Cohort 01" />

      <PhotoCard
        photo={content.photo}
        x={0}
        y={270}
        w={W - m}
        h={900}
        radius={[0, layout.radius.card, layout.radius.card, 0]}
      >
        <Box x={m} y={32}>
          <Chip>{content.dayChip}</Chip>
        </Box>
        <Box x={m} y={900 - 32 - 58}>
          <Chip tone="dark" dot={false}>
            {content.founderCredit.text}
          </Chip>
        </Box>
      </PhotoCard>

      <Box x={m} y={1230}>
        <Headline text={content.headline.text} scale="headline" width={W - m * 2} />
      </Box>
      <Box x={m} y={1440}>
        <Rule />
      </Box>
      <Box x={m} y={1474}>
        <Lead text={content.lead.text} width={780} />
      </Box>

      <ReviewNote
        show={review}
        items={[
          ["Lead line", content.lead],
          ["Founder credit", content.founderCredit],
        ]}
      />
    </Page>
  );
};
