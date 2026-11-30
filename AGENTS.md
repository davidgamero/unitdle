# Unitdle

- React + TypeScript + Vite. Use Node.js 22.12+ and npm. Static GitHub Pages app,
  with relative asset URLs (`base: './'`) so `/unitdle/` hosting works.
- The installable PWA precaches the catalog, icons and app for offline daily and
  practice play. Its service worker stays scoped to `/unitdle/`; the hub-hosted
  `/play/unitdle/` copy uses the Games service worker and its own local saves.
- `src/shared/HeaderFrame.tsx` and its CSS are the canonical shared visual
  baseline for this site, the Games hub and the letter games. Keep Unitdle's
  standalone build self-contained for GitHub Actions. Hide only the hosted
  embedded copy's duplicate header; keep Help and Unit shelf in the hub menu.
- Compact, single-column beaker-lab theme: pale paper, mint glass, green liquid
  accents, measuring marks, readable system type. No promotional eyebrows or hero
  copy. Keep labels, clues, controls, and explanations brief.
- Five turns: field → dated milestone → measures → relation → first letter.
  Wrong guesses and skips each consume a turn. Exact answers win, even on turn 5.
- SI, imperial, US customary, CGS, astronomy, atomic, digital, and other units
  share the catalog. Label regional and historical variants precisely. A pound
  is mass; pound-force is force. US liquid measures differ from imperial ones.
- Dates name a documented adoption, redefinition, or historical milestone—not
  necessarily invention. Use `null` plus an honest explanation for undated origins.
  Keep sources in the catalog and `SOURCES.md`; distinguish exact from approximate
  conversions, and specify which definition is used when units have variants.
- Bundled unit icons are decorative and appear beside readable names in search,
  submitted guesses, the reference shelf, and results. They are not answer clues.
  Keep Twemoji attribution and license; use local SVGs rather than device emoji fonts.
- Keep game rules in `src/game.ts`, facts in `src/catalog.ts`. SI symbols are
  case-sensitive (`s` vs `S`, `h` vs `H`); names and aliases are case-insensitive.
  Match exact whole answer words in text clues and hide them with `[hidden]`.
- Preserve stable IDs, validated browser saves, and the frozen daily pool. Never
  reorder `src/daily-pool.json` or a released versioned pool. The 120-unit v2
  schedule activates on 2026-11-24 UTC; prior dates use the original pool.
  Add future schedules explicitly instead of changing existing answers.
   Daily puzzles reset at 00:00 UTC. Practice saves are independent of daily saves.
- `public/daily-progress.html` serves only today's status and turn count to the
  exact Games hub origin via nonce/source-checked messages. Never expose the
  target unit, guesses, practice state, or identity; unavailable storage is
  unknown rather than new. Keep the GitHub Pages `/unitdle/` subpath intact.
  Permit a user-clicked first-party popup to answer the same restricted request
  when the embedded bridge cannot read an unpartitioned save.
- Suggestions support immediate tap/Enter, arrows, and Escape. Keep names visible,
  preserve focus when dialogs close, and allow large text and narrow layouts to
  reflow. Respect reduced motion and distinguish outcomes by symbols and color.
- Before releases: `npm test`, `npm run build`, and `npm run test:e2e`. Browser
  tests cover Chromium desktop/mobile and WebKit, including the Pages subpath.
- GitHub Actions tests the committed snapshot before publishing. Inspect staged
  files before pushing. Ignore builds, dependencies, test output, and `.private/`.
  Never commit credentials. Verify public HTML, assets, and gameplay after release.
