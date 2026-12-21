# MathMap Landing

Landing page for **[MathMap — Diagnose · AI](https://app.mathmap-ai.web.id)**, an AI-assisted mathematics learning platform. MathMap does not stop at right or wrong: it traces each mistake back to the misconception and prerequisite skill behind it, then builds a learning path that starts with what the student actually needs.

**Who it is for:** students preparing for SAT, SNBT or school exams who want to know where to begin, not just how they scored.

This repository is **separate from the app** on purpose. The app is not modified or imported here.

| | |
|---|---|
| Landing page (live) | https://mathmap-ai.web.id |
| App (live) | https://app.mathmap-ai.web.id |
| App repository | https://github.com/HndrxCodes/MathMap-AI |
| Demo video | https://youtu.be/s2OKHyAU2FI |

## Architecture

Full Next.js (App Router, TypeScript), exported as a **static site** (`output: "export"`). There is no backend, API or database, so it hosts for free on any static host and is fully indexable by search engines.

- React 19 · Next.js 15 · TypeScript · plain CSS (`app/globals.css`)
- Fonts via `next/font/google`: Plus Jakarta Sans (headings), IBM Plex Sans (descriptions, same as the app), Inter (buttons), JetBrains Mono (labels)
- No animation or UI library. The hero 3D map is a small canvas renderer (`components/PrereqGraph.tsx`): drag to rotate, tap a topic to trace its prerequisites
- Screenshots in `public/screenshots/` are real captures of the app, not mockups

## Page narrative

Hero (the hook: "Something earlier never clicked") → Problem (why studying harder does not help) → The idea (a wrong answer is a symptom, traced down the prerequisite chain) → Score vs diagnosis → How it works → Learning path and topics → Tutor and Navigator → SAT & SNBT practice (with a clear note that questions are not official) → What the AI does and does not do → FAQ → Final CTA.

## Run locally

Requires Node.js 20+ (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm start        # serve ./out locally
```

## Configure

Everything you are likely to change is in `lib/config.ts`:

- `SITE_URL`: production domain (canonical URL, sitemap, Open Graph, JSON-LD)
- `GSC_VERIFICATION`: Google Search Console HTML-tag verification code
- `APP_URL`, `GITHUB`, `YT_ID`: external destinations (app, repo, demo video)
- `SHOTS`: screenshot paths under `public/screenshots/`
- `TOPICS`, `TOPICS_SHOWN`: the topic list in "What MathMap maps". The first `TOPICS_SHOWN` are visible and the rest expand. Keep it in sync with the app

When you change the domain, update `SITE_URL` and redeploy so the sitemap and canonical tags follow.

## Structure

```
app/
  layout.tsx       SEO metadata, fonts, JSON-LD
  page.tsx         page composition
  globals.css      design tokens and all styles
  sitemap.ts       /sitemap.xml
  robots.ts        /robots.txt
components/
  Navbar.tsx       sticky nav + mobile menu
  Sections.tsx     Hero … Footer sections (copy lives here)
  PrereqGraph.tsx  draggable 3D prerequisite map (canvas, no dependencies)
  Interactive.tsx  scroll-lit chain, sticky phone journey, topic list, FAQ, shared dropdown motion
  Shot.tsx         phone frame and donut chart
  Logo.tsx         MathMap logo lockup
  Actions.tsx      Launch App / Watch Demo buttons
  Reveal.tsx       scroll-reveal wrapper
lib/config.ts      URLs, SEO values, screenshot map, topic list
public/
  logo/            icon.svg
  screenshots/     app screenshots (.webp, 540×1060)
  og-image.jpg     1200×630 social preview (used by Open Graph)
  google41efb0b9ab38af59.html   Google Search Console verification file
LICENSE            GNU GPL v3
```

## Deploy (free)

Import this repo in **Vercel** (project name `mathmap-ai`, domain `mathmap-ai.web.id`) (framework is detected automatically) or **Cloudflare Pages** (build command `npm run build`, output directory `out`). Every push to `main` redeploys.

After the site is live:

1. Verify the domain in Google Search Console (HTML tag or HTML file, both are already included).
2. Submit `https://mathmap-ai.web.id/sitemap.xml`.

## Notes

- The landing page and the app are two separate deployments: `mathmap-ai.web.id` is this page, `app.mathmap-ai.web.id` is the app. Every Launch button points to the app.
- The SAT and SNBT questions in the app are original and written in the style of the real tests. The page says so on purpose: they are not official items and difficulty levels are estimates. Keep that wording when editing the copy.
- Only capabilities that exist in the app are described on the page. Update the copy and screenshots when the app changes.
- The page is designed for both desktop and mobile. The app itself is currently mobile-first, which is why screenshots are shown in a phone frame.

## License

Copyright (C) 2026 HndrxCodes

This project is free software, licensed under the **GNU General Public License v3.0** (`GPL-3.0-only`). You may use, study, modify and share it, but any distributed derivative work must also be released under GPL-3.0 with its source code available. See [`LICENSE`](LICENSE) for the full text.

The license grants no rights under trademark law to the MathMap name and logo (GPL-3.0, section 7(e)). The MathMap app, in the separate [`MathMap-AI`](https://github.com/HndrxCodes/MathMap-AI) repository, has its own license.


## Landing patch 03 notes

- Hero is vertical: text first, then a 3D globe of the 15 topics (`components/PrereqGraph.tsx`) that blends into the background.
- `HScroll` (in `components/Interactive.tsx`) slides the SAT & SNBT phones sideways while scrolling on mobile; desktop shows a plain 3-column grid.
- Topics list flows sideways first, then down; the toggle is the last chip.
- Headings use Plus Jakarta Sans with looser tracking and word spacing. Phone bezels are thinner.

## Landing patch 04 notes

- Wordmark uses the app's gradient (`#d946ef → #8b5cf6 → #22d3ee`, 135°). The final CTA uses the exact same gradient with a flat 40% dark tint (no glow); text contrast ≥ 7:1 behind the copy.
- "How it works" keeps one sticky phone; the four screens crossfade with a soft blur morph. The active step is the last one whose heading passed mid-screen (the first step is active at the start).
- The Problem section's punch text sits outside the sticky grid, so the sticky column can no longer run into it.
- Descriptions use `text-wrap: balance` and 15px on small phones (no one-word last lines); headings are 1–2px larger.
- New 1200×630 Open Graph image (real logo, headline and two result donuts, no app screenshots; `public/og-image.png|jpg`), referenced with `?v=2` to refresh crawler caches.

## Landing patch 05 notes

- Fonts are self-hosted through `@fontsource/*` (Plus Jakarta Sans, Inter, JetBrains Mono, IBM Plex Sans) instead of `next/font/google`. The Vercel build no longer fetches anything from Google Fonts, which is what made the deployment fail with "An error occurred in `next/font`".

## Landing patch 06 notes

- Desktop "How it works": the phone screens now fill the bezel exactly (the global `.phone img` rule was overriding their width and height), so the right edge and the bottom of the frame are visible.
- The final CTA is back to the original deep violet→blue gradient with the blue glow, so the glass buttons read as glass again; `.btn.s` got a slightly stronger glass look.
- The 3D globe is brighter (atmosphere, dust, wireframe, arcs and inactive nodes), and its edge fade starts later.
