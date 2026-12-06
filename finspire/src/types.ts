/** Approval state carried by every photo and line of copy. */
export type Approval = "approved" | "pending" | "unverified";

export type PhotoAsset = {
  /** Path under public/, e.g. assets/photos/DSC08266.jpg */
  src: string;
  /** Original file name in the FRQ Studio coverage */
  sourceFile: string;
  width: number;
  height: number;
  /** Focal point, 0–1 from the left and top, used for every crop */
  focus: { x: number; y: number };
  /** Who is shown, for consent tracking */
  people: string;
  consent: Approval;
};

export type Copy = {
  text: string;
  status: Approval;
  note?: string;
};

export type CoverContent = {
  eyebrow: string;
  headline: Copy;
  /** Part of the headline drawn in the accent colour (usually the final mark) */
  lead: Copy;
  chip: string;
  photo: PhotoAsset;
};

export type SpeakerInsightContent = {
  dayChip: string;
  topicChip: string;
  quote: Copy;
  speakerName: Copy;
  speakerOrg: Copy;
  photo: PhotoAsset;
};

export type FounderWorkshopContent = {
  dayChip: string;
  headline: Copy;
  lead: Copy;
  founderCredit: Copy;
  photo: PhotoAsset;
};
