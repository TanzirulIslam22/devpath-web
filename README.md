<p align="center">
  <img src="assets/favicon.svg" width="72" height="72" alt="DevPath logo">
</p>

<h1 align="center">DevPath</h1>

<p align="center">
  <strong>A complete, no-fluff web development roadmap.</strong><br>
  Full HTML and CSS reference guides — every topic, distilled into something worth actually knowing.
</p>

<p align="center">
  <a href="https://github.com/TanzirulIslam22/devpath-web/blob/main/LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-green.svg"></a>
  <img alt="HTML topics" src="https://img.shields.io/badge/HTML%20Topics-87-orange">
  <img alt="CSS topics" src="https://img.shields.io/badge/CSS%20Topics-163-blue">
  <img alt="Static" src="https://img.shields.io/badge/Build-Static%20HTML%2FCSS%2FJS-0a0d12">
  <a href="https://github.com/TanzirulIslam22/devpath-web/actions"><img alt="checks" src="https://github.com/TanzirulIslam22/devpath-web/actions/workflows/checks.yml/badge.svg"></a>
</p>

---

## About

DevPath is a self-contained learning site built to be read once and revised forever.
No frameworks, no backend, no build step — just three static pages and clean content
that works anywhere you can host a folder.

- **Homepage** — the roadmap overview and module index.
- **HTML Reference** — 87 topics across 16 chapters, plus a master checklist.
- **CSS Reference** — 163 topics across 21 chapters, with full worked examples.

JavaScript, TypeScript and MERN modules are planned as next chapters.

## Features

- Dark, developer-friendly design with syntax-highlighted code blocks
- **Site-wide search** across all 250 topics in both guides — press `/` anywhere or click the search icon
- Fixed sidebar table of contents with live search and scroll-spy highlighting
- One-click copy buttons on every code block
- Reading-progress bar and back-to-top control on all guides
- Fully responsive — mobile TOC drawer included
- Accessibility-minded: skip links, focus-visible styles, `prefers-reduced-motion` support, semantic landmarks
- Zero dependencies, ~5k lines of hand-written content

## Quick start

```bash
# clone
git clone https://github.com/TanzirulIslam22/devpath-web.git
cd devpath-web

# serve locally (any static server works)
npx serve .
```

Then open `http://localhost:3000`.

### Deploy to Netlify

Drag-and-drop the project folder at [app.netlify.com/drop](https://app.netlify.com/drop),
or use the included `netlify.toml` with any CI/CD hook. No build command needed.

### Validation

```bash
npm test        # runs scripts/validate.js (tag balance + anchor checks)
```

The same check runs automatically on every push via the GitHub Actions workflow.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `/` | Open site-wide search |
| `Alt` + `/` | Focus the guide's table-of-contents search |
| `Alt` + `↓` / `j` | Jump to the next topic |
| `Alt` + `↑` / `k` | Jump to the previous topic |
| `Esc` | Close the search, mobile nav or TOC drawer |

## Project structure

```
devpath-web/
├── index.html          # homepage / roadmap overview
├── html.html           # complete HTML reference (87 topics)
├── css.html            # complete CSS reference (163 topics)
├── 404.html            # not-found page
├── assets/
│   ├── style.css       # design system + layouts
│   ├── main.js         # highlighter, scroll-spy, TOC filter, copy, progress
│   └── favicon.svg     # site icon
├── robots.txt
├── sitemap.xml
├── _redirects          # Netlify redirect rules
├── netlify.toml        # Netlify build config
└── LICENSE             # MIT
```

## Learning order

1. **HTML** — structure first. Work the 16 chapters, then run the master checklist.
2. **CSS** — when HTML feels automatic, style it. Work the 21 chapters and the full card example.
3. **JavaScript / TypeScript / MERN** — coming soon. Tracked in [ROADMAP.md](ROADMAP.md).

## FAQ

**Do I need to memorize all the topics?** No. Learn which category a problem
belongs to, then reach for the right element or property. The master checklist
exists so you know when you're actually ready to move on.

**Why static files?** No build step, no dependencies, no lock-in. The content is
the product — it deploys to any host and stays readable in ten years.

**How do I revise?** Read a guide start to finish once, then come back every few
months and skim one chapter. The sidebar TOC search and scroll-spy make that fast.

**Can I contribute?** Yes — see [CONTRIBUTING.md](CONTRIBUTING.md).

## Author

**Tanzirul Islam** — CSE, RUET

- GitHub: [TanzirulIslam22](https://github.com/TanzirulIslam22)
- Email: [tanzirul.islam56@gmail.com](mailto:tanzirul.islam56@gmail.com)

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Tanzirul Islam.
