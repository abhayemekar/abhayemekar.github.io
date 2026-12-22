# CLAUDE.md

Personal portfolio for Abhay Yemekar. A home page plus one static page per case
study, prerendered at build time and deployed to GitHub Pages at the apex domain
`abhayemekar.me`. The overhaul plan is `docs/PORTFOLIO_BRIEF.md`. Decisions so
far are in `docs/AUDIT.md` and `docs/STRATEGY.md`. The current design is v5
("Lens", in the Monsoon colours): `docs/V5-PLAN.md` holds its decisions and
measurements, and `docs/V5-CHECKLIST.md` what the site includes and leaves out,
with reasons.

## Commands

```bash
npm run dev          # Vite on :5173; pages rendered per request by src/entry-server.tsx
npm run build        # typecheck → client build → SSR build → prerender → budget check
npm run preview      # serve dist/ on :4173 (production check)
npm run typecheck    # tsc --noEmit alone
npm run gen:assets   # regenerate the favicons from the SVG monogram (sharp)
npm run gen:og       # regenerate public/og/*.png share cards (headless Chrome, real fonts)
npm run gen:media    # regenerate public/media/<slug>/ posters, films, stills and the portrait (sharp)
npm run check:links  # visit every link on the live site (or pass a base URL)
```

There is no test suite and no linter. `npm run build` is the gate. It fails on a
type error, on an unfilled template marker, on content that contradicts itself
(see "Checked at build time"), and on a page over its weight budget
(`scripts/check-budgets.mjs`). Any of those fails the deploy. The budgets:
- **Initial JS:** 10 kB.
- **Deferred JS:** 10 kB for every chunk loaded after first paint together
  (the lens, the claims, the skills, the footer, the explainer, the films, the
  motion layer). v5 measures 4.3 kB.
- **CSS:** 15 kB. **HTML:** 40 kB.
- **Fonts:** 130 KiB.
- **Images:** 400 kB per page, counted as the largest AVIF of every picture.
  Films load on demand and aren't counted.

Audits, run against `npm run preview`:

```bash
npx lighthouse@12 http://localhost:4173/ --chrome-flags="--headless=new --no-sandbox"
```

Add `--preset=desktop` for the desktop pass. Run 3 times and take the median. Both
form factors must stay at 95+ in all four categories. Don't pass `--preset=perf`:
it isn't a real preset and silently produces junk numbers.

The CDP harnesses live outside the repo in `C:\Playground\claude-work\portfolio\harness`.
The ones for v5:
- `clicktest.mjs`: real mouse clicks on the hero's buttons. **Run it after any
  change to the hero or the lens.** Pressing a button from code hides the bug
  where something invisible sits on top of it
- `v5p1.mjs` (hero, lens), `v5p2.mjs` (tiles), `v5p3.mjs` (claims, skills),
  `v5p4.mjs` (footer), `v5case.mjs` (case pages), `v5nav.mjs` (header)
- `axe-quick.mjs`: axe on given paths at 360 and 1280 in both themes;
  `axe-open.mjs` does the home page with everything opened
- `v5contrast.mjs`: every text pair in use, both themes
- `csp.mjs`: content-security-policy violations on every page
- `lh.mjs`: Lighthouse, 3 runs plus the median
- `print.mjs`: pages saved as PDF; `vt.mjs`: page transitions
- `content-diff.mjs`: every line of the live site's text still present locally
  (`LOOSE=1` ignores CSS case and `[ ]`)

The owner's Windows has animations off, so Chrome on this machine reports reduced
motion unless told otherwise (`--force-prefers-no-reduced-motion`). Check both.
Screenshots from a background tab can show unfinished frames and missing lazy
images: scroll through a visible tab before believing one. Under Git Bash, prefix
harness runs with `MSYS_NO_PATHCONV=1`, or a path argument like `/` turns into a
Windows path.

Results go to `runs/<date>-<label>/`. Pull requests into `main` run the same
`npm run build` gate (`.github/workflows/check.yml`).

## Stack

- **Vite 8** + **React 19** + **TypeScript 7** (strict). React renders at **build
  time only**: no React reaches the browser.
- **Tailwind CSS v4** via `@tailwindcss/vite`, CSS-first, with no
  `tailwind.config.js`.
- **Motion:** CSS transitions plus a few small TypeScript enhancers. No animation
  library.
- **sharp** (devDep) for offline asset generation.
- No router, no CMS, no analytics, no tracking. Content lives in typed TS files.

## Rendering

`src/entry-server.tsx` owns the routes: `/`, `/work/<slug>/` per entry in
`src/data/caseStudies.ts`, and `404.html`. It renders each one with `react-dom/static`
`prerender()` into `index.html`, replacing `<!--app-head-->` and
`<!--app-html-->`.

- **Build:** `scripts/prerender.mjs` writes `dist/<route>/index.html` and
  `dist/404.html`. It adds the content security policy to every page, generates
  `sitemap.xml`, `llms.txt`, `robots.txt` and `CNAME` from the same data, and
  prints any TODOs.
- **Dev:** the `render-in-dev` plugin in `vite.config.ts` runs the same function
  per request. Dev and prod HTML are identical. Editing a TSX file reloads the
  page, since there is no client component to hot-swap.

The browser gets HTML, CSS, fonts and `src/client/main.ts`, about 2 kB gzip of
plain TypeScript: the theme toggle, the nav's current-section marker, and a fix
that stops a clicked new-tab link keeping its focus ring. The rest loads after
first paint, only on pages that need it, about 4 kB together:
- **The lens** (`lens.ts`): the hero and the project tiles.
- **Check me** (`check.ts`), **the skills stack** (`skills.ts`) and **the footer**
  (`footer.ts`: copy email, "Your visit").
- **The CandidLens explainer** (`explainer.ts`) and **the films** (`films.ts`).
- **The motion layer** (`src/client/motion/`): draws the case pages' diagram, only
  when `<html data-motion="on">`.

Interactive behaviour goes in `src/client/` as small enhancers keyed on `data-*`
attributes. Pages must work fully without them. If something ever needs real
client state, hydrate that one component with `hydrateRoot`. Don't bring React
back for the whole page.

Never read `window`, `document` or `localStorage` in a component. Components run
in Node.

## Layout

```
src/data/          all content; editing these needs no markup changes
                   (claims.ts = "Check me"; skills.ts = the stack; media.ts = posters and films)
src/pages/         HomePage, CaseStudyPage, NotFoundPage, RedirectPage
src/components/    sections plus Nav, ProfileLinks, SectionShell, Poster, CaseMedia, Diagram, LinkRow, TodoMark, Icons
src/client/        the only browser JS: main, theme, active-section, lens, check, skills, footer, explainer, films
src/client/motion/ boot, reveals (the diagram)
src/lib/           head.ts (per-page meta), todo.ts (placeholder mechanism)
src/styles/        globals.css (tokens), fonts.css, tones.css (coloured grounds), lens.css, tiles.css,
                   check.css, stack.css, footer.css, motion.css, print.css
scripts/           prerender, check-budgets, check-links, gen-og, gen-assets, gen-media, candidlens-sample.mts
public/            site.webmanifest, favicons, og/*.png, media/<slug>/ (generated); robots.txt and CNAME come from the prerender
index.html         the template: static head tags, inline head script, markers
docs/              brief, audit, strategy, plans and reports, contrast table, mockups, media-src (captures)
```

**Content changes belong in `src/data/*.ts`.** That split is the point of the
architecture: copy, projects, case studies and education are data, not JSX.

The home page order is hero, proof sentence, About, Projects (five tiles, then
"More projects"), Check me, Skills, Experience, Education, then the footer, which
is also the page's `#contact`. The ids live in `src/data/sections.ts`; Projects
keeps the id `work` so old `/#work` links still land.

## Conventions

### Checked at build time

Content that points at other content is checked when the site is built, so a page
can't contradict itself. The build stops if:
- a claim's quote in `claims.ts` is no longer, word for word, on the page it links to
- a tile's step ids in `caseStudies.ts` (`tile.steps`) aren't in that study's diagram
- a tool in `skills.ts` points at a project or employer that isn't on the site
- a CandidLens quote isn't at its offsets

`skills.ts` lists a project under a tool only where a real line of its public code
uses it. Check the code before adding one; a README mention isn't enough. PyTorch
and SSE have no place listed until the owner says where he used them.

### The lens

A second layer sits exactly over the first and shows how it's made: the tools
behind the headline's words, and the main steps of a project's own architecture
under its screenshot. `lens.ts` moves `--x`, `--y` and `--r`; `lens.css` cuts the
circle.
- The inside layer has `pointer-events: none`. Without it, it swallows every click
  on the links and buttons below. In the hero the lens also goes home when the
  pointer nears the buttons.
- "See inside" is the keyboard and touch way in. It also takes `aria-hidden` off
  the layer.
- Nothing inside `.lens-inside` may transition. The reduced-motion rule in
  `globals.css` gives every element a near-zero transition, which would leave the
  lens a few frames behind itself.

### Check me, and "Your visit"

All seven claims, with answers and sources, are in the HTML. `check.css` folds them
away under `html.js`; if the script can't load, `main.ts` sets `data-check="open"`
and the plain list comes back. The footer counts projects opened and claims
checked from `visit` events, in memory only. It must never be stored or sent.

### The CandidLens explainer

`CandidLensExplainer.tsx` renders real CandidLens output from
`src/data/candidlens-sample.json` on the CandidLens case page: one fictional resume,
scored by the production engine through the public demo. Provenance travels
inside the JSON.

- `src/lib/candidlens.ts` checks every quote against its offsets at build time, and
  the build fails if one is off.
- Regenerate the sample with `scripts/candidlens-sample.mts` (usage is in its
  header). Never hand-edit scores or rationales.
- The prerendered markup holds every criterion and both the clear and the blind
  resume. The script only switches which is shown, so without JS the first
  criterion shows with all evidence underlined.

### Missing facts: `todo()`

Never invent a metric or a detail. Put `todo('what is needed')` in the data. It
renders as a dashed chip in `npm run dev`, is left out of production HTML, and is
listed as a warning by the prerender. A field that can be missing is typed
`string | Todo`. Render it through `TodoMark` / `isTodo`.

### Renaming a project

CandidLens was HireLens until v1.5.0 (18 Nov 2026). A rename is data: give the
case study its new `slug` and `name`, and record the old ones in `formerly`. The
prerender then keeps the old URL as a redirect page (`RedirectPage.tsx`, a
0-second meta refresh with the new canonical URL; GitHub Pages has no server
redirects), and the case page says "Formerly …". Rename `public/media/<slug>/`
(`npm run gen:media -- <slug>` rebuilds one project) and rerun `npm run gen:og`.
Keep numbers measured before the rename under the name they were measured with.
A project's name also appears in `skills.ts` and `claims.ts`; the build says so if
one is missed.

### Design tokens (v5 "Monsoon")

Colours are CSS custom properties in `src/styles/globals.css`, bridged to Tailwind
through `@theme inline`. Use the semantic utilities (`bg-field`, `bg-bg-2`,
`text-fg-muted`, `stroke-mark`), never raw hex in components.

- **Palette:** white paper, deep green ink (`fg` #06302a), a mint `field` (#97e0b2)
  for the header, hero and footer, kokum (`accent` #b5124f, `mark` #cc1c5e) for
  underlines, key words and measured values, and a pink `wash` (#ffc6da) behind
  evidence.
- **Tones** (`tones.css`): `<… className="tone" data-tone="deep|pink|tint|mint|leaf|pop">`
  sets a ground and redefines the text tokens inside it, so links, buttons and
  meta text follow. A project's tone is `tile.tone` in its case study: the same one
  colours its tile, the top of its page, the "Next case study" band and its share
  card.
- **Dark theme:** deep greens, and the lens inverts, so its inside is the light mint.
- **Type tokens:**
  - `.hero__title`: the role, across the container's full width, the largest text
  - `text-title`: case-study h1s (44–88px)
  - `text-h2`: section headings (32–56px)
  - `text-work`, `text-name`, `text-section`, `text-h3`, `text-lede`
  - `.u-meta`: 15px metadata (dates, counts, link rows)
- **Contrast:** every text pair clears WCAG AA in both themes, and marks clear 3:1.
  The measured table is `docs/CONTRAST.md`. After changing a colour, re-measure from
  computed styles. On `field`, use `fg` or `fg-muted`, never `fg-subtle`.
- **Smallest text:** 15px, except code-like text (13px) and the diagram's SVG labels
  (13px, from 1280px, where the SVG shows).

**Buttons** (`.u-btn`, `.u-btn--ghost`, `.u-btn--small`) are solid keys that lift on
hover. **Sections for reading** (About, Experience, Education, the case pages'
bodies) stay on white with 2px ink lines and no boxes.

**Headings:** Anek Latin, weight 700, and 800 for the hero and the footer.

**Diagram grammar** (`Diagram.tsx`, typed specs in `caseStudies.ts`): dashed = LLM
step, solid = deterministic code, pill = data, pink = the trust path. The tiles'
"See inside" uses the same grammar. The SVG shows from 1280px, where its smallest
label renders at 13px. Below that, the same nodes render as a stacked list.

### Header and profile links

The sticky header (`Nav.tsx`) never hides: the name on the left, every link on the
right (the owner's layout). From 640px it carries Projects, Skills and Experience.
GitHub and LinkedIn are words from 860px and round icon buttons below that
(`.u-icon-btn--word`), and the resume is an outlined pill. The theme toggle sits in
the header from 640px and in the footer below that, because the header has to fit
in 320px.

### Theme

**Light is the default, whatever the OS says.** The dark theme applies only
when the visitor chooses it with the toggle: the inline head script reads
`localStorage.theme` and sets `data-theme`. `src/client/theme.ts` writes storage
**only on click**. The toggle is a pressed/unpressed "Dark theme" button and stays
hidden without JS.

### Motion

**A small progressive enhancement.** The HTML is complete without it, and nothing
is hidden unless the thing that reveals it is certain to run.

The inline head script in `index.html` sets `data-motion="on" | "paused"` before
first paint, from the OS setting only: `prefers-reduced-motion` means paused.
`main.ts` follows the setting if it changes while the page is open. There is no
site-wide motion toggle.

**Most motion answers the visitor.** There are no scroll fade-ups: v5 removed them.
- **The lens** follows the pointer, eased. With motion paused it jumps instead, so
  it works for everyone. Its one entrance is a roll across the headline.
- **Check me:** the stamp lands and the evidence wash sweeps in (CSS).
- **The diagram** on case pages: nodes pop in, then the edges draw
  (`pathLength=1`), each arrowhead returning as its line lands. Only a diagram
  below the fold gets `.is-pending`.
- **Films** (`films.ts`): each case page's "In the product" film has its own
  **Pause film / Play film** button (WCAG 2.2.2). It runs only while on screen, over
  the still that carries the real alt text. Films start playing when motion is on
  and data saver is off.
- **Page transitions:** cross-document View Transitions. A project's name (`.vt` +
  `vt(slug)`, on an inline-block) morphs from its tile, the 404 list or the "Next
  case study" band into the case-study title.
- **Evidence marks** in the explainer sweep their wash in as a criterion is chosen.
- **No count-ups:** metric values are evidence, so they never animate through
  numbers that weren't measured.

Easings are `--ease-entrance`, `--ease-hover` and `--ease-expo`, with durations
150/250/500ms. Under `prefers-reduced-motion` the global rule in `globals.css`
collapses every transition and animation.

### Fonts

`src/styles/fonts.css` declares the faces by hand, latin subset only, 83 KiB in
total (budget 130):
- **Anek Latin** (Ek Type, the weight-only file, 100–800; 45 KB): all text.
- **JetBrains Mono** (40 KB): code-like text only (the explainer, the diagram). The
  home page doesn't download it.

Don't import the Fontsource index CSS: it ships subsets this site never renders.
The latin range has no arrow glyphs, so arrows are SVG (`Icons.tsx`).

Each face has a metric-matched local fallback (`size-adjust`, `ascent-override`)
measured in Chrome, so the swap moves nothing. Anek has one per weight in use: a new
weight needs its own (`fallback.mjs` measures it, `cls-slowfont.mjs` shows the shift
with a font that arrives late). `vite.config.ts` preloads
Anek Latin, the face of the hero's `<h1>`. It has to be a plugin because Vite
content-hashes font filenames.

### SEO and sharing

- **Per-page tags** (title, description ≤ 160 characters, canonical, OG,
  Twitter) come from `src/lib/head.ts`.
- **JSON-LD** comes from `src/lib/structured-data.ts`: Person, WebSite and
  ProfilePage on the home page; SoftwareSourceCode or SoftwareApplication plus a
  BreadcrumbList on each case study. Structured data repeats only what the page
  says, with no ratings and no counts.
- **Share cards:** the copy is `ogCards` in the entry. After changing a title, a
  tone or a poster, run `npm run gen:og` and commit the PNGs.
- **The proof sentence** under the hero (`proof` in `profile.ts`) holds two measured
  figures. Update the figure, its link and the dates together.
- The hero's `<h1>` reads "Abhay Yemekar, Full-stack AI Engineer": the name is a
  screen-reader-only span, because the header already shows it.

### Print

`print.css` turns every page into ink on white from either theme, puts the name at
the top, drops the controls and opens every claim. Check it with `print.mjs` after
adding a section: a new coloured ground needs its tokens reset there.

### Accessibility

- Semantic sectioning elements and exactly one `<h1>` per page.
- A skip link as the first focusable node.
- A visible `:focus-visible` outline on everything interactive. A mouse click on a
  new-tab link drops its focus (`main.ts`), so the ring doesn't reappear when the
  visitor comes back; keyboard activation keeps it.
- Standalone links and buttons are 44px tap targets (`.u-tap`, `.u-btn`,
  `.u-icon-btn`, `.u-pill-link`).
- External links carry `target="_blank" rel="noopener noreferrer"`; the mailto
  link does not. The resume opens in a new tab.

## Hard constraints

These are the owner's rules, not preferences.

- **Never commit a phone number or home address**: not in source, markup, meta,
  OG tags, JSON-LD, or commit messages. Public contact is the `mailto:` link only.
  **One exception, chosen by the owner on 2026-10-15:** his phone number may appear
  inside `public/resume.pdf` (his own resume, served as-is), knowing it stays in the
  public git history. It must never be copied into a page, meta tag, JSON-LD or
  commit message. Before replacing the PDF, check it for a home address.
  The JSON-LD `PostalAddress` is city-level (Pune / Maharashtra / IN) on purpose:
  no `streetAddress`, no `postalCode`, no `telephone`.
- **Never link to or copy anything from the private `inksl_ay` repo.** It is
  yDirect's real source. The public `abhay-yemekar/ydirect` repo is docs/product
  only and must stay labelled "source private".
- **Never run `git push` on your own initiative.** By default, hand the owner the
  command. When he explicitly asks you to push, run it in his Terminal panel,
  never in a background shell, so any SSH passphrase prompt reaches him. A push
  to `main` deploys the live site, so larger changes go through a PR into `main`
  (v3 through PR #1, v4 through PR #2, v5 from `redesign/v5-lens`).
- **No AI attribution in commits or PRs:** no `Co-Authored-By` trailer and no
  "Generated with" line.
- Git identity is set with `--local` only, never `--global`.
- The remote uses the `github-personal` SSH alias, never plain `github.com`. The
  default host resolves to a work identity on this machine.
- No invented projects or metrics. Numbers on the site are measured or absent.
- No analytics or tracking. The footer's privacy note says "No cookies, no
  analytics, no forms", and the content security policy (`scripts/prerender.mjs`)
  lets pages load only this site's own files. Adding analytics, a form, an embed or
  a third-party font means changing both, and looking at consent again.
- **The owner's photo:** only the crop in `docs/media-src/portrait.jpg`, with its
  metadata removed, may be in the repo. Never alter his face.
- `profile.resumeUrl` points at `public/resume.pdf`, Abhay's own resume. Set it back
  to `null` if the file is removed, so the link can never 404. Don't generate or
  edit the resume's content.
- Ask before adding a dependency (`docs/PORTFOLIO_BRIEF.md`, hard rule 5).

## Deploy

The repo is `abhayemekar/abhayemekar.github.io`, in the **abhayemekar**
organisation. It moved there from the personal account on 2026-12-09, so its
fallback address is `abhayemekar.github.io`; the old
`abhay-yemekar/abhay-yemekar.github.io` URLs redirect. The domain abhayemekar.me
is verified for the org (the `_github-pages-challenge-abhayemekar` TXT record
at Namecheap: never delete it), and HTTPS is enforced.

Pushing to `main` triggers `.github/workflows/deploy.yml`: `npm ci` →
`npm run build` → `upload-pages-artifact` → `deploy-pages`. The build includes the
prerender and the budget check, all plain Node, so it runs the same on the Linux
runner. Pages source is set to GitHub Actions. `base` is `/` because the site is
served from the root of a domain. That's the apex abhayemekar.me today, and it
would equally be `abhayemekar.github.io`, which redirects there while the
custom domain is set. The address is one constant, `profile.siteUrl`. The
prerender derives the canonical URLs, sitemap, `robots.txt`, `llms.txt` and
`CNAME` from it. To drop the custom domain:
1. Set `siteUrl` to the github.io address.
2. Remove the domain in the repo's Pages settings.
3. Run `npm run gen:og`.

Pull requests into `main` run `.github/workflows/check.yml`: the same
`npm ci` → `npm run build` gate, with no deploy. Big changes (each redesign) go
through a PR and ship by merging it.

`.github/workflows/links.yml` runs `npm run check:links` on the live site every
Monday and fails if a link is dead. GitHub pauses schedules after 60 days without a
commit; the Actions tab turns it back on. A 429 from ForecastGPT's host means its
free server is asleep and has been asked too often, not that it's gone.
