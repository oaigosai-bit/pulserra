# Finspire Cohort 1 · Day 1 & 2 Wrap-Up
## Phase 1: asset audit, direction and open items

Updated 6 December 2026. Format: a short video (9:16 master) built in Remotion, not a swipe carousel.
Client files (photography, logos, copy, renders) are kept out of this public repository.

## 1. What is available

| Asset | Status | Notes |
|---|---|---|
| Storytelling brief | Received | Storyline, beats, copy and approval caveats. |
| Brand system (Figma) | Received | Approved launch and teaser frames: white / warm off-white grounds, slate wordmark, charcoal type, orange full stops and short orange rules, full-colour DTV and SNB lockup. |
| Logos | Received | Finspire wordmark (vector), DTV (vector and colour), SNB (colour raster, vector preferred). |
| Event photography | Received | FRQ Studio coverage, Day 1 and Day 2, full resolution. |
| Founder interviews | Received | 13 min vertical video, about six founders. Not yet transcribed. |
| Rejected agency work | Reviewed | Earlier wrap-up video. Used only as a list of what to avoid. |
| Brand typeface | **Licence missing** | Neo Sans Std is the headline face in Figma. 42dot Sans (open licence, used in the approved teaser) stands in until Neo Sans files and a video licence are supplied. |

## 2. What the rejected video got wrong, and what this direction does instead

| Rejected video | This direction |
|---|---|
| Dark navy cards with orange glows | The approved light Finspire system from Figma |
| Background-removed speaker cut-outs | Whole, uncut photographs shown as taken |
| Speaker-led beats; founders appear late | Founders lead; speakers appear with founders in frame |
| Small type and dark washes over group shots | Large editorial type, no colour washes on photos |
| Unapproved quotes | Every line carries an approval status; review renders list anything not approved |

Not used: AI-generated or AI-altered images found in the Figma file (Magnific and similar backgrounds, expanded or retouched imagery, cut-outs).

## 3. Phase 1 key frames, final (1080 × 1920)

All three frames share one grid (`grid` in `src/theme/tokens.ts`): header, 872 × 900 photo card, text block, orange rule and a line under it.

1. **Cover**: founders at work across the room, headline, DTV | SNB lockup.
2. **Speaker insight (Day 1, SNB)**: speaker with founders in the foreground, short quote excerpt.
3. **Founder showcase**: two founders in conversation, no label on the photo.

Render with `npx remotion still src/index.ts <Cover|SpeakerInsight|FounderShowcase> out/<id>.png`.

## 4. Wrap-up film (WrapUp, 37 s, 1080 × 1920, 30 fps, silent)

Eight beats from the brief on the same grid: hook, SNB quote, MISA, three Day 2 founder questions, founder showcase, closing with the Cohort 01 group. The header and photo card stay fixed; each new photo wipes up inside the card, type rises line by line, the orange rule draws in, and photos push in slowly.

## 5. Open items before publishing

1. Speaker approval for the quotes named in the brief.
2. Confirmation that the Day 2 sessions ran as planned, and what founders actually produced.
3. Names and consent for founders shown in close-ups (for example the Fineksi team).
4. Speaker names and titles as they should appear.
5. Startup count used in the cover copy.
6. Neo Sans Std font files with a licence that covers video.
7. Vector SNB logo and lockup clear-space rules.
8. Day 2 session credits (Munthir Alsheddie, Ali Abusalah, Taha Nasir) and Taha's session confirmation.
9. Founder interview transcripts (or approval to transcribe them) for the founder-voice beat.
10. Music or audio direction, and whether an Arabic version is needed.
11. Instagram feed 4:5 adaptation, after the 9:16 direction is approved.
