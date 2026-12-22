# What a portfolio can have, and what ours should

> All 13 items under "Add" are built in v5, and so is the photo and the line about
> life outside work. PyTorch and SSE still need a place; Hugging Face and LangGraph
> have theirs.

Written on 2026-12-22 for the v5 plan. Each item has one verdict: **have**,
**add**, **needs you**, **later** or **no**.

How it was checked: a script read the home pages of 27 known portfolios (AI
engineers, developers and designers) and counted common parts. The counts are
automatic and approximate. Legal pages were counted on 24 of them.

## Have (30)

| Area | Items |
|---|---|
| First screen | Role as the headline; one-line pitch |
| Work | Case studies; architecture diagrams; decisions and trade-offs; live links; source links; your role on each project; short product films; a "More projects" list |
| About you | About text; experience; education; skills; resume PDF (outdated, see below) |
| Contact | Email, GitHub and LinkedIn |
| Quality | Phone layout; dark theme; keyboard and screen-reader support; reduced motion; speed budgets |
| Search and sharing | Titles, sitemap and robots file; share cards; structured data; `llms.txt` |
| Basics | Own domain with HTTPS; 404 page; favicon and manifest; copyright line; MIT license |

## Add (13): no new facts needed

| Item | Why |
|---|---|
| Current job and past companies in the hero | Visitors now have to scroll to learn where you work |
| One sentence of proof with sources | The strongest numbers are hidden inside case studies |
| "Built with" on every project | Links skills to projects where people look for it |
| Lens: "See inside" | The site's main idea |
| Check me | The main reason to stay |
| Skills as a stack | Replaces the cards |
| Copy email button | A `mailto:` link does nothing on a PC with no mail app |
| Short privacy note | Three honest lines, in the footer |
| Credits line | Font, code license, and who owns the words |
| Print styles | There are none today, and recruiters do print or save pages as PDF |
| "Last updated" date | Shows the site is alive |
| Weekly link check | Five live projects on free hosting; we should know first if one breaks |
| Content security policy | Tells the browser to run only our own scripts |

## Needs you (9), most useful first

| Item | What to send | Why |
|---|---|---|
| New resume | The PDF | The current one says HireLens and has no PyTurbo |
| Writing | Three topics; I can draft from the case studies, you edit | 21 of 27 have it, more than anything else we lack |
| Recommendations | Two or three real quotes, with name, role and permission | Someone else's word is worth more than ours |
| One work result | A number from Tata Elxsi or Translytics that you're allowed to share | Work experience has almost no results today |
| Photo | One clear picture | The site never shows who you are |
| Something personal | One or two lines: hobbies, languages you speak | People remember people |
| Four tools | Did you use Hugging Face, LangGraph, PyTorch and SSE? Where? | No use of them was found in your public code. If not used, they should go |
| Voice demo | 60 to 90 seconds on CandidLens | Shows how you explain things |
| Google Search Console | Sign in and add the domain | Shows which searches find you, without tracking visitors |

## Later (9)

| Item | When |
|---|---|
| RSS feed | With the first post |
| Site search | After about 15 posts |
| Talks | After the first talk |
| Open-source contributions to other projects | When there are some to show |
| Booking link | When you're actively interviewing |
| AI assistant that answers about you | It needs a server and costs money, and it can say wrong things about you. "Check me" does the job safely |
| Optional sound | After launch, off by default |
| A hidden PyTurbo surprise | After launch |
| Hindi or Marathi version | If you want that audience |

## No (19)

| Item | Why not |
|---|---|
| Cookie banner | We set no cookies. Only 1 of 24 shows one, and it runs analytics |
| Terms and conditions | We sell nothing and have no accounts |
| Long privacy policy | We collect nothing. The short note covers it |
| Visitor analytics | Your rule: no tracking. It would also bring the privacy paperwork back |
| Visitor counter | Tracking, for a number nobody needs |
| Contact form | Needs a server, brings spam, and collects personal data |
| Phone, WhatsApp or home address | Your rule |
| Skill bars and percentages | "Python 90%" means nothing |
| Certificates wall | You removed certificates in v4 |
| Newsletter or popup | Nothing to send yet |
| Entry or loading screen | Hides the work from busy people |
| Autoplay music | Annoying, and an accessibility failure |
| Custom cursor on the whole site | Hurts usability. The lens stays in its own areas |
| GitHub graph or star counts | Third-party content, and small numbers don't help |
| Guestbook or comments | Needs moderation |
| Client logos | Using a company's logo needs its permission. Names in text are enough |
| "Now" and "Uses" pages | One line in the hero is enough |
| Services and pricing | You want a role, not clients |
| `security.txt`, `humans.txt`, offline app | No benefit for a small static site |

DueDiff also stays off the site (owner's decision, 2026-12-22).

## Privacy, in detail

- **Cookies:** none. The site stores one thing: the theme, in the visitor's
  browser, and only after they press the theme button. The European Commission's
  guidance treats short-lived display preferences as not needing consent, and
  expects a clear notice if they last longer. Ours lasts, so the note says so.
- **Hosting:** GitHub says it logs the IP address of visitors to GitHub Pages
  sites, for security. The note says that too.
- **What would change this:** analytics, a form, comments, embedded videos or
  third-party fonts. Any of those means looking at consent again.
- This is a practical reading, not legal advice.

The footer text:

> **Privacy.** No cookies, no analytics, no forms. If you switch the theme, your
> browser remembers it. GitHub hosts this site and logs visitor IP addresses for
> security.
