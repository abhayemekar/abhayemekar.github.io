# v5 plan: a page you can see inside

Written on 2026-12-22 and updated the same day with the owner's choices.
Status: **all six phases are built on `redesign/v5-lens`**. It goes live when the
owner merges its pull request into `main`.

- Working mockup: [`mockups/v5/index.html`](mockups/v5/index.html). The bar at the
  bottom switches the skills version, the suggested additions and the motion.
- Everything a portfolio could include, with a verdict on each:
  [`V5-CHECKLIST.md`](V5-CHECKLIST.md)

## The request

The site looks plain. Make it colourful, with small animations and things to do,
so visitors enjoy it and stay longer. Learn from other sites without copying
them.

## Why it feels plain today

1. **One quiet colour.** Paper white, with orange only on underlines and numbers.
2. **An empty first screen.** The right half of the hero has nothing in it.
3. **The same box everywhere.** Projects, skills and education look alike.
4. **Nothing to do** apart from links and a hover preview.
5. **The owner sees the still version.** Windows has "Animation effects" turned
   off on his PC, and the site follows that setting.

## What the reference sites teach

islamalsoultan.com is a pixel village, kalpakdoshi.in is an old computer on a
desk, and thoufik.space is a sky that follows the clock. Each has **one idea that
belongs to its owner**, and everything follows from it. A new colour alone won't
do that.

We don't take their weight (0.7 to 5.7 MB, against our 150 kB), the entry screen,
the 11px text or the cookie notice.

## Decided

| Question | Choice |
|---|---|
| Leading idea | **Lens.** The hero says "I build AI systems that show their work", so visitors can see inside the page |
| Colours | **Monsoon** |
| Skills as metro lines | **Dropped** |
| DueDiff | **Not on the site** |
| Skills version | **The stack** |
| Font | **Anek Latin**, replacing both Instrument faces |
| Job line in the hero | **Yes** |
| Hugging Face, LangGraph, PyTorch, SSE | **Keep all four.** Hugging Face: self-learning. LangGraph: at work. PyTorch and SSE: where is still to be confirmed |
| Decisions in the five case studies | **Approved**; the draft marks are gone |
| Photo | The one in the blue shirt in front of the plants, cropped. No AI changes to the face |
| About you | Snooker, series, esports, riding |
| Resume, work result, recommendations | Later, when the owner has them |

### Monsoon

| Token | Value | Used for |
|---|---|---|
| Field | `#97e0b2` | Header, hero, footer |
| Ink | `#06302a` | Text, and the inside of the lens |
| Line | `#ff9cc2` | Lines inside the lens |
| Pop | `#b5124f` | PyTurbo's tile, the AI layer, card edges |
| Wash | `#ffc6da` | Highlights, and one tile |
| Leaf | `#5fc48b` | The backend layer |
| Tint | `#e2f5e8` | Quiet sections |

Measured on the built pages, the lowest text contrast is 5.5:1 in light and 6.0:1
in dark (AA needs 4.5:1). In the dark theme the lens inverts: the page is deep
green and the inside is the light mint.

## Should skills be mapped to projects?

**Yes, but the project should carry the map, not the skills section.** Someone
scanning skills wants to find a word fast. Someone reading a project wants to
know what it's made of. So:

1. **Each project says "Built with …".** That's the real mapping.
2. **The skills section stays a clean list you can scan.** Pressing a tool shows
   where it was used, for anyone who wants proof.

The tools were checked against the public repositories on 2026-12-22. All but
four were found in use: Hugging Face, LangGraph, PyTorch and SSE. The owner
confirmed all four stay (see Decided), so the section says where each was used
only when that's known.

**The new design is a stack:** six coloured layers, from Frontend down to
Shipping, like one app cut open. It fits both "Full-stack" and the lens. A plain
three-column list is the alternative.

## The page

| Section | v5 |
|---|---|
| Header | Name on the left, every link on the right: Projects, Skills, Experience, GitHub, LinkedIn, Resume, then the theme toggle. GitHub and LinkedIn are words from 860px and icons below that (owner's choice, 2026-12-22) |
| Hero | Full-width headline with the lens; one line with the current job and past companies |
| Proof | One large sentence with two sourced numbers. The npm figure carries its date |
| Projects | Five coloured tiles with "See inside" and "Built with" |
| Check me | Seven claims, each answered by a quote already on the site |
| Skills | The stack |
| About, Experience, Education | Calm white sections, for reading |
| Footer | Email, copy button, "Your visit", a short privacy note, credits |

"Your visit" is counted in the page's memory only. Nothing is stored or sent.

**Kept from the v4 review:** light by default, the role as the largest text,
nothing under 14px, GitHub, LinkedIn and the resume always in the header, no
entry screen, and everything reachable without playing.

## Motion

- **Mostly motion that answers the visitor:** the lens follows, the inside opens
  as a growing circle, a stamp lands on a claim.
- **One entrance:** the lens rolls across the headline once and stops.
- **Removed:** the fade-up on every section.
- **With Windows animations off, everything still works,** without the easing.

## Type

**Anek Latin**, by the Mumbai foundry Ek Type, under the Open Font License. It
replaces Instrument Sans and Instrument Serif: 45 kB instead of 79 kB. It needs
one new package, `@fontsource-variable/anek-latin`.

## Build order

Each phase stops at screenshots, and is committed only after an OK.

| Priority | Phase | What ships |
|---|---|---|
| **1** | Look and lens | Colours, type, header, hero with the lens, the job line, the proof sentence |
| **2** | Projects | Coloured tiles, "See inside" from the real diagrams, "Built with" |
| **3** | Check me and skills | The claims section, the stack |
| **4** | Reading sections and footer | About, Experience, Education, copy email, privacy note, credits, "Your visit" |
| **5** | The other pages | Case studies, 404, dark theme, share cards, favicon, print styles |
| **6** | Proof and launch | Lighthouse, axe, contrast table, phones, keyboard, animations off, link check, content security policy, `CLAUDE.md`, a pull request |

Anything the owner sends (resume, photo, quotes, a work result) fits into the
phase that's open at the time. **Writing** is its own project after launch.

## Limits that stay

- Script: 10 kB at load and 10 kB after. Lighthouse 95 or higher, phone and desktop.
- No new facts. Every claim's answer is a quote already on the site, and the
  build should fail if that quote changes.
- Works without JavaScript: every word, project and diagram is in the HTML.

## Phase 1 results (2026-12-22)

| Check | Result |
|---|---|
| Lighthouse, home, phone, median of 3 | 99 / 100 / 100 / 100, LCP 1.9 s (v4: 2.1 s), CLS 0 |
| Lighthouse, one run each | Home on desktop 100 × 4; the CandidLens page on phone 99 / 100 / 100 / 100 |
| axe, home and CandidLens, 360 and 1280, both themes | 0 violations |
| Sideways overflow, seven widths from 320 to 1920 | None |
| Lens at 4× CPU slowdown | 60 frames a second (median); clicks answer within 80 ms |
| Weight | Fonts 83 KiB (was 117). Script 1.9 kB at load and 3.0 kB after |
| Without JavaScript, and with animations off | The hero is complete; the lens jumps instead of gliding |

One bug got through the first check and was fixed before the commit: the lens sat
over the hero's buttons and swallowed mouse clicks. The check had pressed the
button from code. `clicktest.mjs` now clicks with a real pointer.

## Phase 2 results (2026-12-22)

- Five tiles, each with its own ground, in a 7/5, 5/7, full-width grid.
- "See inside" shows five main steps, taken by id from the case study's own
  architecture diagram. The build fails if a step isn't in the diagram.
- "Built with" is the stack line the case study already had.
- The hover videos are gone, with their files (0.7 MB). The case-page films stay.

| Check | Result |
|---|---|
| Real mouse, animations on and off | The lens follows, the button opens and closes, and a click on the screenshot opens the case study |
| Steps inside each tile, seven widths from 320 to 1920 | None cut off, no sideways overflow |
| axe with all six insides open, 360 and 1280, both themes | 0 violations |
| Lighthouse, home | Phone, median of 3: 99 / 100 / 100 / 100, LCP 1.7 s, CLS 0. Desktop, one run: 100 × 4 |

## Phase 3 results (2026-12-22)

- **Check me:** seven claims, three true and four made up, each settled by a quote
  copied word for word from the page it links to. The build fails if a quote no
  longer matches its page (tested by changing one). Two of the mockup's quotes
  weren't on the pages it named, so they were replaced.
- **Skills:** the stack, with 57 tools in six layers. Pressing one of 54 shows
  where it was used, with links. Each project was matched to a real line of code
  in the public repositories, which removed two wrong matches for ForecastGPT.
  PyTorch and SSE have no place yet, and Git needs none.
- Both sections now follow Projects. The one-line descriptions on the old skill
  cards are gone.

| Check | Result |
|---|---|
| Game by mouse and by keyboard | Works. Focus moves to the next button, which reads out the verdict and the quote |
| Card height, five widths from 320 to 1920 | Never changes during play, so the page doesn't jump |
| Without JavaScript, or if the script can't load | All seven claims show with their answers and sources |
| axe while playing, 360 and 1280, both themes | 0 violations |
| Lighthouse, home | Phone, median of 3: 99 / 100 / 100 / 100, LCP 1.9 s, CLS 0. Desktop, one run: 100 × 4 |

## Phase 4 results (2026-12-22)

- **About:** the owner's photo beside the story, and a line about life outside
  work. The photo is cropped only. Its metadata is removed, and the original
  isn't in the repo.
- **Experience and Education:** plain rows under ink lines, with no cards or rail.
- **Footer:** the hero's colour, a copy-email button, the privacy note, credits and
  the date of the last update.
- **Your visit:** counts projects opened (or held under the lens for 0.6 s) and
  claims checked. It lives in the page's memory only.
- The fade-up is gone from every section, on the case pages too. Those keep the
  diagram that draws itself and the opening media frames.

| Check | Result |
|---|---|
| Copy email with a real click | The address reaches the clipboard; the button says "Copied", then returns |
| Your visit | Counts right, ignores a passing mouse, and stores nothing: no cookies, no local or session storage |
| Photo | 13 or 37 kB. No location or camera data in the file |
| axe, home while playing and yDirect, 360 and 1280, both themes | 0 violations |
| Sideways overflow, six widths from 320 to 1920 | None |
| Lighthouse, home | Phone, three runs: 99 / 100 / 100 / 100 each, LCP 1.9 s, CLS 0 |

The page is about 11 screens long on a laptop (thoufik.space is 8, islamalsoultan.com 30).

## Phase 5 results (2026-12-22)

- **Case studies** open on their own tile's colour, and the "Next case study" band
  has the next one's. Decisions show "Chose" and "Over" in kokum.
- **Media frames** no longer open with a wipe, so a film can't be caught blank. Only
  the architecture diagram still draws itself.
- **Share cards:** the page's colour, its title, and the lens over a real
  screenshot. The home card shows the lens over the headline.
- **Icons:** a mint A with a pink bar on deep green.
- **Print and "Save as PDF":** ink on white from either theme, his name at the
  top, no controls, and all seven claims with their answers. The home page is 7
  pages and CandidLens 6.

| Check | Result |
|---|---|
| axe on all five case pages and the 404, 360 and 1280, both themes | 0 violations |
| Sideways overflow on those six pages, six widths from 320 to 1920 | None |
| Film, explainer, blind review, diagram, next and back links, by mouse | All work |
| The old HireLens address | Lands on CandidLens |
| Page transitions | Run with animations on, and stay off without them |
| Lighthouse, phone, one run each | Home 99, CandidLens 99, PyTurbo 100; 100 in the other three categories |

## Phase 6 results (2026-12-22)

- **Content security policy** on every page, written by the prerender: only the
  site's own scripts run, and nothing loads from anywhere else.
- **Weekly link check:** every page, anchor and outside link on the live site, each
  Monday. It starts once this is on `main`.
- **Docs:** `CLAUDE.md`, `README.md` and [the contrast table](CONTRAST.md) describe v5.

| Check | Result |
|---|---|
| Lighthouse, phone, median of 3 on six pages | 99–100 / 100 / 100 / 100 |
| Lighthouse, desktop, median of 3 on six pages | 100 / 100 / 100 / 100 |
| LCP on phones; CLS | 1.66–1.81 s; 0, and 0.018 at worst with a font that arrives 1.5 s late (it was 0.16 before each weight got its own matched fallback) |
| Lowest text contrast | 5.04:1 in light, 5.52:1 in dark |
| Security policy, eight addresses in both themes, every button pressed | 0 violations; an injected script and an outside image are both refused |
| Links | 93 checked, none broken. Four can't be checked by a script |
| Text of the v4 site | All still there, except the skill cards' one-line descriptions, the "Projects /" trail and "No tracking", which the privacy note replaces |

## After launch

- The owner's new resume, a work result he may share, and recommendations.
- Where PyTorch and SSE were used, for the Skills section.
- Writing: two or three articles drafted from the case studies, then an RSS feed.
- Google Search Console, which needs his sign-in.
