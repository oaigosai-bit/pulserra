import React from "react";
import { Box, Page } from "./Page";
import { Header } from "./Header";
import { PhotoCard } from "./Photo";
import { Chip } from "./Chip";
import { Rule } from "./Type";
import { grid, layout } from "../theme/tokens";
import type { PhotoAsset } from "../types";

/**
 * The one layout every key frame shares: header, photo card, text block,
 * orange rule and a line of content under it. Scenes only supply content.
 */
export const KeyFrame: React.FC<{
  photo: PhotoAsset;
  pill?: string;
  eyebrow?: string;
  text: React.ReactNode;
  belowRule: React.ReactNode;
}> = ({ photo, pill, eyebrow = "Cohort 01", text, belowRule }) => {
  const r = layout.radius.card;
  return (
    <Page>
      <Header eyebrow={eyebrow} />
      <PhotoCard photo={photo} {...grid.photo} radius={[r, r, r, r]}>
        {pill ? (
          <Box x={grid.pillInset} y={grid.pillInset}>
            <Chip>{pill}</Chip>
          </Box>
        ) : null}
      </PhotoCard>
      <Box x={layout.margin} y={grid.textTop} w={grid.photo.w}>
        {text}
      </Box>
      <Box x={layout.margin} y={grid.ruleTop}>
        <Rule />
      </Box>
      <Box x={layout.margin} y={grid.belowRule}>
        {belowRule}
      </Box>
    </Page>
  );
};
