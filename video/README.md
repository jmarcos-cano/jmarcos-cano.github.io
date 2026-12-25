# Deploy paths video

A 30 second widescreen video of the "How a change reaches production" diagram. A 3D camera follows the infrastructure path,
then the app and config update path, then pulls back to show both.

```sh
npm install
npm run render            # out/deploy-paths.mp4
npm run render -- 5 17 27 # single frames, to check a change
```

Needs `ffmpeg` on the PATH and a Playwright Chromium (`npx playwright install chromium`).
Text and timing are in `scene.html`; the wording mirrors `flow` in `../src/data/site.ts`.

## Career film: "12 years. 46 seconds."

A 58 second widescreen film with sound: the career as a git history, about four seconds per card.

```sh
node career.mjs          # out/career.mp4
node career.mjs 6.6 34   # single frames, to check a change
```

Text and pace come from `../src/data/career.ts`, the same file the /career page uses. The drawing is in `career.html`.
The soundtrack is synthesised in `career-score.mjs`, so there is no music to license.
