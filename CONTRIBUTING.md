# Contributing to DevPath

Thanks for wanting to help. DevPath stays small on purpose — a few static pages
with hand-written content, no build step, no framework.

## Ground rules

- **Content accuracy first.** Every topic must be correct, current and useful on its own.
- **No fluff.** Explanations are deliberately terse; prefer a good example over prose.
- **No dependencies.** No npm packages, no CDN scripts, no build tools.
- **Accessibility matters.** New UI must include skip links, keyboard support and
  reduced-motion handling where relevant.

## How to contribute

1. Fork the repo and create a branch: `git checkout -b fix/short-description`.
2. Make your change. Keep commits small and descriptive.
3. Verify locally with any static server (e.g. `npx serve .`).
4. Open a pull request describing the change and why it matters.

## Code style

- HTML: semantic landmarks, one topic per `<section id="...">`, escaped entities in code blocks.
- CSS: custom properties from the design system in `assets/style.css`.
- JS: plain ES5-style `var`/functions to keep `assets/main.js` dependency-free.
