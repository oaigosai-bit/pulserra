# Finspire Cohort 1 · Day 1 & 2 wrap-up

Remotion project for the Finspire wrap-up video.

- `src/theme/tokens.ts`: colours, type scale, grid and motion values (from the Finspire Figma brand frames)
- `src/components/`: reusable building blocks (Page, Header, PhotoCard, Headline, QuoteBlock, Chip, PartnerLockup, ReviewNote)
- `src/scenes/`: the three approved key frames (stills)
- `src/video/`: the full wrap-up film (`WrapUp` composition), built on the same grid
- `src/content/` and `public/assets/`: client copy, photography and logos. **Not committed** (this repository is public). Get them from the project drive.

```bash
npm i
npm run dev
```

Render the film or a still (this environment uses the pre-installed Chromium):

```bash
npx remotion render src/index.ts WrapUp out/WrapUp.mp4 --crf=16 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion still src/index.ts Cover out/Cover.png --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
```

Fonts: 42dot Sans (SIL Open Font License, see `public/fonts/OFL-42dot-Sans.txt`) stands in for Neo Sans Std.
