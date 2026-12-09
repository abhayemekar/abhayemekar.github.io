# abhayemekar.me

The portfolio of Abhay Yemekar, a full-stack AI engineer who builds AI systems
that show their work. Live at **[abhayemekar.me](https://abhayemekar.me)**.

It has a home page and five case studies, each a static HTML page. React renders
them at build time. The browser gets complete HTML, CSS, fonts and about 2 kB of
JavaScript, plus about 2 kB more after first paint for the reveals, the project
card previews and the case-page films. Everything still reads and works without
it. No framework runtime, no animation library, no analytics, no tracking.

## What's worth reading

- **[The CandidLens explainer](src/components/CandidLensExplainer.tsx).** Real
  output from the CandidLens production engine: one fictional resume, six
  criteria, each score tied to the exact characters it cites. The build fails if
  a quote isn't at its offsets ([`src/lib/candidlens.ts`](src/lib/candidlens.ts)),
  and [`scripts/candidlens-sample.mts`](scripts/candidlens-sample.mts)
  regenerates the data.
- **[Motion as progressive enhancement](src/client/motion/reveals.ts).** The
  HTML is complete without it. Reveals are CSS transitions that an
  IntersectionObserver switches on, and only below the fold, so nothing is
  hidden by anything that might not run. Reduced motion follows the OS, and each
  case-page film has its own Pause / Play button
  ([`src/client/films.ts`](src/client/films.ts)).
- **[Prerendering without a framework](src/entry-server.tsx).** `react-dom/static`
  renders each route at build time. The dev server runs the same function, so dev
  and production HTML are identical, and with no hydration there's no mismatch to
  debug. A renamed project's old URL is prerendered as a redirect page, so
  shared links keep working.
- **[Missing facts can't ship](src/lib/todo.ts).** An unmeasured number or an
  unknown detail is a `todo()` in the data. It shows in development, is omitted
  from production, and is listed by every build.
- **[The design tokens](src/styles/globals.css).** Warm paper, warm ink and one
  signal orange, light by default. The orange marks evidence and lights up on
  interaction, nothing else. Every text pair is measured for contrast in both
  themes ([`docs/CONTRAST.md`](docs/CONTRAST.md)), and the font fallbacks are
  metric-matched so the font swap moves nothing.
- **[The budgets](scripts/check-budgets.mjs).** The build fails if a page goes
  over any of these:
  - 10 kB of JS at page start
  - 10 kB of JS after first paint
  - 15 kB of CSS
  - 40 kB of HTML
  - 400 kB of images (the worst case)

  It also fails if the fonts total more than 130 KiB.

## Numbers

Measured on the production build (`npm run preview`, lighthouse@12, median of
three runs), October 2026, v4 ([report](docs/V4-REPORT.md)):

| | |
|---|---|
| Lighthouse, mobile | 98–99 / 100 / 100 / 100 on every indexed page |
| Lighthouse, desktop | 100 / 100 / 100 / 100 on every indexed page |
| Largest Contentful Paint, mobile | 1.90–2.19 s (simulated slow 4G) |
| Cumulative Layout Shift | 0 on every page |
| JavaScript | 1.9 kB at page start, 2.2 kB after first paint |
| Fonts | 117 KiB shipped; the home page downloads 78 KiB |
| axe-core 4.14 | 0 violations on every page, both themes, at 360px and 1280px |

## Stack

| | |
|---|---|
| Build | Vite 8, TypeScript 7 (strict) |
| Rendering | React 19, at build time only (`react-dom/static`) |
| Styling | Tailwind CSS v4 (CSS-first, no config file) |
| Motion | CSS transitions and cross-document View Transitions, switched by a few small TypeScript enhancers |
| Fonts | Instrument Sans, Instrument Serif Italic, JetBrains Mono: self-hosted, latin subset, metric-matched fallbacks |
| Assets | favicons and project media with `sharp` (`npm run gen:media`); share cards screenshotted by headless Chrome (`npm run gen:og`) |
| Deploy | GitHub Actions to GitHub Pages |

## Running it

Requires Node 22 or later.

```bash
npm install
npm run dev        # http://localhost:5173, rendered by the same code as production
```

```bash
npm run build      # typecheck → client build → SSR build → prerender → budget check
npm run preview    # serve dist/ on :4173
```

`npm run build` is the gate. A type error, an unfilled template marker, a
misplaced quote in the CandidLens sample, or a page over budget all fail it, and
so fail the deploy.

## Structure

```
src/data/          all content as typed TS: profile, case studies, experience, education, skills
src/pages/         HomePage, CaseStudyPage, NotFoundPage, RedirectPage
src/components/    sections, the header links, the diagram, case-page media, the CandidLens explainer
src/client/        the only browser JS: theme toggle, nav marker, explainer, films
src/client/motion/ reveals and card previews, loaded after first paint
src/lib/           head tags, JSON-LD, todo(), the CandidLens sample checks
src/entry-server.tsx  routes, prerender, sitemap, llms.txt, share-card copy
scripts/           prerender, budgets, share cards, favicons, media, CandidLens sample
docs/              the audit, strategy, v4 plan and report, contrast table, screenshots and media captures
```

Editing copy means editing `src/data/*.ts`; no markup changes are needed.
`CLAUDE.md` holds the working conventions. `docs/` records how the site got
here, from the [audit](docs/AUDIT.md) through the
[strategy](docs/STRATEGY.md), the [v2 report](docs/REPORT.md) and the
[v3 redesign](docs/V3-REPORT.md) to the [v4 redesign](docs/V4-REPORT.md).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, then
`npm run build`, then upload the Pages artifact and deploy. Everything is plain
Node, so the Linux runner builds exactly what Windows does. The share cards,
favicons and media are committed, so CI needs neither a browser nor sharp. Pull
requests into `main` run the same build as a check, without deploying.

## License

The code is open source under the [MIT License](LICENSE): the build setup,
components, styles, client scripts and generator scripts. Take what's useful.

The content is not covered, and all rights are reserved. That means:
- the writing: the copy, case studies and data in `src/data/`
- the images: the project media, screenshots, share cards and favicon mark in
  `public/` and `docs/`
- the resume, `public/resume.pdf`

Please don't reuse the content as your own. The fonts keep their own licenses
(SIL Open Font License) through Fontsource.
