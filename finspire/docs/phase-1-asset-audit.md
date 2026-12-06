# Finspire Cohort 1 · Day 1 & 2 Wrap-Up
## Phase 1 asset audit and missing requirements

Audited 6 December 2026. Format: a short video slideshow built in Remotion, not a swipe carousel.

## 1. What is available

| Asset | Status | Notes |
|---|---|---|
| Storytelling brief (`Finspire_Day_1_and_2_Wrap_Up_Brief.md`) | Received | Storyline, 8-beat structure, copy, quotes and approval caveats. This is the only Finspire file supplied. |
| Brand guidelines (logo, colour, type, co-branding rules) | **Missing** | Not uploaded. Nothing in Google Drive. No Figma file link given. |
| Original event photography, Day 1 and Day 2 | **Missing** | No photos supplied. The brief requires original photography only, so nothing can be substituted. |
| Design references / moodboard | **Missing** | Not supplied. |
| Rejected agency work | **Missing** | Not supplied, and no notes on why it was rejected. |
| Finspire / DTV / SNB / MISA logo files | **Missing** | Vector (SVG or PDF) needed, with lockup and clear-space rules. |
| Fonts | **Missing** | Brand typefaces, licensed for video, in Latin and Arabic if Arabic is used. |
| Figma | Partly available | The connected Figma account holds a **View** seat on a Starter team, and no Finspire file was linked. Reading a shared file works; editing in Figma does not. |
| Remotion project | Ready | `finspire/` scaffolded, Studio runs, Remotion skills installed. |

Google Drive was searched for "Finspire", "DTV", "SNB", "Bootcamp", "Cohort", "brand", "Dhahran" and "fintech", plus every file changed since 25 November. The DTV files found (Cannes event pack, camera request, content direction overview, DVP Cohort 2 case studies) are not Finspire material and were not used.

## 2. Blocking gaps for the three static compositions

| Composition | Needs before it can be designed |
|---|---|
| **A. Cover** ("What can change in two days?") | Brand kit; one strong wide room shot showing founders, not the stage. |
| **B. Speaker insight** (Ahmed Alyousef, SNB) | Photo of Ahmed **with founders**, not a podium portrait; Ahmed's confirmed title; SNB approval of the quote; SNB logo and co-branding rule. |
| **C. Founder-focused workshop scene** (Day 2 customer clinic) | Day 2 photos of founders working, ideally showing real workshop outputs; confirmation the session ran; consent to show the founders and anything legible on their work. |

## 3. Content approvals still open (from the brief)

1. SNB quote: "Our aim is: we're adding value, and we're growing together." Needs speaker approval.
2. MISA excerpt (Karim Samakie). Needs speaker approval.
3. The revised SNB and MISA endorsements are **on hold**. They will not be used, and nothing will suggest guaranteed banking partnerships, licences or residency.
4. Day 2 delivery and actual outcomes. The current Day 2 copy is planned, not verified.
5. Founder testimonial for beat 07. Not yet captured.
6. Names and titles for all speakers, and the social tags.
7. The "Business Model & Market" session speaker is still to be confirmed.

## 4. Video spec decisions needed

| Decision | Proposal, to confirm |
|---|---|
| Aspect ratios | Master 1080 × 1350 (4:5) for LinkedIn and Instagram feed, plus a 1080 × 1920 (9:16) Stories cut. Add 16:9 only if needed. |
| Length | 45–60 s, about 8 beats of 5–7 s each. |
| Frame rate | 30 fps. |
| Audio | A licensed music track, or silent with captions. Is there approved audio? |
| Language | English only, or English and Arabic? This changes the layout system. |
| Motion | Slow push-ins on photos, masked reveals, line-by-line type. No flashy transitions. |

## 5. Production approach once assets arrive

- All brand values (colour, type scale, spacing, safe margins, motion timing) live in one `src/theme/tokens.ts`. No values are hard-coded in components.
- Reusable components: `PhotoFrame`, `Headline`, `QuoteBlock`, `Attribution`, `DayMarker`, `PartnerLockup`, `SafeArea`.
- Each composition is registered as a `<Still>` for review, then promoted to a `<Composition>` for motion after sign-off.
- Every photo carries its source file name and approval status in data, so unapproved assets can't slip through.

## 6. Requested from the team

1. Finspire brand guidelines (PDF) and the Figma file link, if there is one.
2. Logo packs: Finspire, DTV, SNB, MISA.
3. Brand font files, or the font names and licences.
4. Day 1 and Day 2 photo selects (originals, full resolution), with names of the people shown.
5. The rejected agency work, with the feedback given.
6. Any design references the client has approved.
7. Status of the quote approvals and the Day 2 confirmation.
