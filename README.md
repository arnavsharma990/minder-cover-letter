# Minder · Local-First Remediation — Application (Web Edition)

A web edition of **Arnav Sharma's LFX Mentorship, Winter 2027 application for Minder**.
It presents the submitted cover letter in full, then explains the twelve-week execution
plan step by step with every contribution linked to its original thread.

- **Live site:** <https://arnavsharma990.github.io/minder-cover-letter/>
- **Visualize the PDF:** <https://arnavsharma990.github.io/minder-cover-letter/Arnav_Sharma_Minder_lfx.pdf>

## What is on the page

- **Overview** — the proposal at a glance: a pure **Render** phase, a human review gate,
  and a scoped **Apply** phase, plus the key facts from the application.
- **The letter** — the complete cover letter, unchanged, with a sticky table of contents,
  inline links for every reference, and a download of the original PDF.
- **Execution plan** — an interactive explorer for all six phases of the 12-week plan
  (weeks, deliverable, and linked work for each) followed by the four risks and fallbacks.
- **Track record** — a visual index of the work referenced in the letter: Minder PRs and
  issues, `minder-remediator`, upstream NuttX reports, LLM4S issues, and the portfolio.
- **Contact** — email, GitHub, portfolio, and the PDF download.

The original PDF is bundled at `public/Arnav_Sharma_Minder_lfx.pdf` and always available
from the header, the letter, and the closing section.

## Tech stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- Bespoke CSS (no UI framework), split by section under `src/styles/`
- Self-hosted variable fonts via `@fontsource-variable`: Newsreader, Manrope, JetBrains Mono
- Icons from [Lucide](https://lucide.dev)
- No backend, no tracking, no runtime external requests

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## Project structure

```text
├── public/
│   ├── Arnav_Sharma_Minder_lfx.pdf   # original submitted application
│   └── favicon.svg
├── src/
│   ├── components/                   # Header, Hero, Letter, Plan, TrackRecord, Closing
│   ├── data/content.ts               # letter text, plan steps, links, risks, nav
│   ├── hooks/useScroll.ts            # reading progress, scroll-spy, reveal-on-scroll
│   ├── styles/                       # base tokens + one stylesheet per section
│   ├── App.tsx
│   └── main.tsx
├── .github/workflows/deploy.yml      # GitHub Pages deployment
└── index.html
```

## Editing content

All copy and links live in `src/data/content.ts` and the section components:

- **Links** (`links`) — email, GitHub, portfolio, `minder-remediator`, PRs, issues.
- **Plan steps** (`planSteps`) — weeks, summary, deliverable, and linked work per phase.
- **Letter** (`src/components/Letter.tsx`) — the full letter text with inline link targets.

## Deployment

The build uses a relative base (`base: './'` in `vite.config.ts`), so `dist/` is portable
to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages, or an object store.

A GitHub Actions workflow at `.github/workflows/deploy.yml` builds and publishes the site
to GitHub Pages on every push to `main`. In the repository settings, set
**Pages → Build and deployment → Source** to **GitHub Actions**.

## Credits

Cover letter, project, and all linked work by **Arnav Sharma**.
Minder is an open-source project of the OpenSSF / Linux Foundation.
