import React from "react";
import { Box, Page } from "../components/Page";
import { Header } from "../components/Header";
import { PhotoCard } from "../components/Photo";
import { Chip } from "../components/Chip";
import { Attribution, QuoteBlock } from "../components/Quote";
import { ReviewNote } from "../components/ReviewNote";
import { layout } from "../theme/tokens";
import type { SpeakerInsightContent } from "../types";

const W = 1080;

/**
 * Speaker as enabler: the photo keeps founders in the foreground and the
 * quote leads. No cut-outs, no portrait-only framing.
 */
export const SpeakerInsightScene: React.FC<{ content: SpeakerInsightContent; review?: boolean }> = ({
  content,
  review = true,
}) => {
  const m = layout.margin;
  return (
    <Page>
      <Header eyebrow="Cohort 01" />

      <PhotoCard
        photo={content.photo}
        x={m}
        y={270}
        w={W - m * 2}
        h={860}
        radius={[layout.radius.card, layout.radius.card, layout.radius.card, layout.radius.card]}
      >
        <Box x={32} y={32} style={{ display: "flex", gap: 12 }}>
          <Chip>{content.dayChip}</Chip>
          <Chip dot={false}>{content.topicChip}</Chip>
        </Box>
      </PhotoCard>

      <Box x={m} y={1200}>
        <QuoteBlock text={content.quote.text} width={W - m * 2 - 20} />
      </Box>

      <Box x={m} y={1478}>
        <Attribution name={content.speakerName.text} org={content.speakerOrg.text} />
      </Box>

      <ReviewNote
        show={review}
        items={[
          ["Quote", content.quote],
          ["Name", content.speakerName],
          ["Title", content.speakerOrg],
        ]}
      />
    </Page>
  );
};
