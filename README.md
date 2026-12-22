# abhayemekar.me

The portfolio of Abhay Yemekar, a full-stack AI engineer who builds AI systems
that show their work. Live at **[abhayemekar.me](https://abhayemekar.me)**.

It has a home page and five case studies, each a static HTML page. React renders
them at build time. The browser gets complete HTML, CSS, fonts and about 2 kB of
JavaScript, plus about 4 kB more after first paint for the lens, the claims game
and the films. Everything still reads and works without it. No framework runtime,
no animation library, no cookies, no analytics, no tracking.

The idea is in the headline, "I build AI systems that show their work", so the page
can be seen into: a lens shows the tools behind the words and the architecture
behind each screenshot.

## What's worth reading

- **[The CandidLens explainer](src/components/CandidLensExplainer.tsx).** Real
  output from the CandidLens production engine: one fictional resume, six
  criteria, each score tied to the exact characters it cites. The build fails if
  a quote isn't at its offsets ([`src/lib/candidlens.ts`](src/lib/candidlens.ts)),
  and [`scripts/candidlens-sample.mts`](scripts/candidlens-sample.mts)
  regenerates the data.
- **[The lens](src/client/lens.ts).** A second layer over the first, cut to a circle
  that follows the pointer. Under a project's screenshot it shows the main steps of
  that project's own architecture diagram, taken from the same data
  ([`src/components/FeaturedProjects.tsx`](src/components/FeaturedProjects.tsx)). A
  "See inside" button does the same for keyboard and touch.
- **[Claims that can't outlive their evidence](src/data/claims.ts).** "Check me" asks
  the visitor to call seven claims true or made up, then shows the quote that
  settles each one. The build fails if a quote is no longer, word for word, on the
  page it links to.
- **[Prerendering without a framework](src/entry-server.tsx).** `react-dom/static`
  renders each route at build time. The dev server runs the same function, so dev
  and production HTML are identical, and with no hydration there's no mismatch to
  debug. A renamed project's old URL is prerendered as a redirect page, so
  shared links keep working.
- **[Missing facts can't ship](src/lib/todo.ts).** An unmeasured number or an
  unknown detail is a `todo()` in the data. It shows in development, is omitted
  from production, and is listed by every build.
- **[The design tokens](src/styles/globals.css)** and
  **[coloured grounds](src/styles/tones.css).** Mint, deep green, kokum and pink. A
  tone redefines the text tokens inside it, so links, buttons and small text follow
  the ground they sit on. Every text pair is measured for contrast in both themes
  ([`docs/CONTRAST.md`](docs/CONTRAST.md)), and the font fallbacks are metric-matched
  so the font swap moves nothing.
- **[A content security policy on static hosting](scripts/prerender.mjs).** GitHub
  Pages can't send headers, so the prerender writes the policy into each page, with
  the hash of its one inline script.
- **[A weekly link check](scripts/check-links.mjs).** Plain Node, no dependencies:
  every page, anchor and outside link on the live site.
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
three runs), December 2026, v5 ([plan and results](docs/V5-PLAN.md)):

| | |
|---|---|
| Lighthouse, mobile | 99–100 / 100 / 100 / 100 on every indexed page |
| Lighthouse, desktop | 100 / 100 / 100 / 100 on every indexed page |
| Largest Contentful Paint, mobile | 1.66–1.81 s (simulated slow 4G) |
| Cumulative Layout Shift | 0 on every page; 0.02 at worst when the font arrives 1.5 s late |
| JavaScript | 2.1 kB at page start, 4.3 kB after first paint |
| Fonts | 83 KiB shipped; the home page downloads 44 KiB |
| Lowest text contrast | 5.0:1 in light, 5.5:1 in dark |
| axe-core 4.14 | 0 violations on every page, both themes, at 360px and 1280px |

## Stack

| | |
|---|---|
| Build | Vite 8, TypeScript 7 (strict) |
| Rendering | React 19, at build time only (`react-dom/static`) |
| Styling | Tailwind CSS v4 (CSS-first, no config file) |
| Motion | CSS and cross-document View Transitions, switched by a few small TypeScript enhancers |
| Fonts | Anek Latin and JetBrains Mono: self-hosted, latin subset, metric-matched fallbacks |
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
npm run check:links -- http://localhost:4173
```

`npm run build` is the gate. A type error, an unfilled template marker, a quote that
isn't on the page it cites, a skill pointing at a project that isn't here, or a page
over budget all fail it, and so fail the deploy.

## Structure

```
src/data/          all content as typed TS: profile, case studies, claims, experience, education, skills
src/pages/         HomePage, CaseStudyPage, NotFoundPage, RedirectPage
src/components/    sections, the header links, the diagram, case-page media, the CandidLens explainer
src/client/        the only browser JS: theme, nav marker, lens, claims, skills, footer, explainer, films
src/client/motion/ draws the case studies' diagrams, loaded after first paint
src/lib/           head tags, JSON-LD, todo(), the CandidLens sample checks
src/entry-server.tsx  routes, prerender, sitemap, llms.txt, share-card copy
scripts/           prerender, budgets, link check, share cards, favicons, media, CandidLens sample
docs/              the audit, strategy, plans and reports, contrast table, mockups and media captures
```

Editing copy means editing `src/data/*.ts`; no markup changes are needed.
`CLAUDE.md` holds the working conventions. `docs/` records how the site got
here, from the [audit](docs/AUDIT.md) through the
[strategy](docs/STRATEGY.md), the [v2 report](docs/REPORT.md) and the
[v3](docs/V3-REPORT.md) and [v4](docs/V4-REPORT.md) redesigns to
[v5](docs/V5-PLAN.md).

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
- the images: my photo, the project media, screenshots, share cards and favicon
  mark in `public/` and `docs/`
- the resume, `public/resume.pdf`

Please don't reuse the content as your own. The fonts keep their own licenses
(SIL Open Font License) through Fontsource.
