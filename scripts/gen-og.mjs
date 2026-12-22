/**
 * Renders the 1200×630 share cards (Open Graph) into public/og/<slug>.png: the
 * page's own colour, its title, and the lens over it.
 *
 *   npm run gen:og
 *
 * The cards are HTML screenshotted by headless Chrome, so they use the site's
 * real fonts and tokens. (sharp/librsvg, used for the favicons, only sees fonts
 * installed on the machine.) The copy comes from src/entry-server.tsx
 * (`ogCards`), loaded through Vite, so a card can't disagree with its page.
 *
 * Run offline after changing a title or a case study. The PNGs are committed,
 * so CI never needs a browser. Set CHROME_PATH if Chrome isn't found.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { createServer } from 'vite'

const root = resolve(import.meta.dirname, '..')
const outDir = join(root, 'public', 'og')
const font = (path) => pathToFileURL(join(root, 'node_modules', path)).href

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)
const chrome = CHROME_CANDIDATES.find((path) => existsSync(path))
if (!chrome) throw new Error('No Chrome or Edge found. Set CHROME_PATH.')

/** The light grounds of src/styles/tones.css: a card opens on the same colour as its page. */
const TONES = {
  mint: { bg: '#97e0b2', fg: '#06302a' },
  deep: { bg: '#06302a', fg: '#dcf7e5' },
  pink: { bg: '#ffc6da', fg: '#06302a' },
  tint: { bg: '#e2f5e8', fg: '#06302a' },
  pop: { bg: '#b5124f', fg: '#ffffff' },
}
/** What the lens shows (the light tokens in globals.css). */
const INSIDE = { bg: '#06302a', line: '#ff9cc2' }

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Where the lens sits, and how big, in card pixels. */
const HOME_LENS = { x: 860, y: 240, r: 145 }
const CASE_LENS = { x: 945, y: 300, r: 235 }

/** The name's size by its length, so a long one stays clear of the lens. */
const nameSize = (name) => (name.length > 9 ? 110 : 148)

function cardHtml(card) {
  const tone = TONES[card.tone]
  const home = card.slug === 'home'
  const lens = home ? HOME_LENS : CASE_LENS
  const lines = card.lines.map((line) => `<span>${escape(line)}</span>`).join('')
  const poster = card.poster && pathToFileURL(join(root, 'public', 'media', card.poster)).href
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: D; src: url('${font('@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2')}'); font-weight: 100 800; }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { position: relative; background: ${tone.bg}; color: ${tone.fg}; font-family: D, Arial, sans-serif; }
.name { position: absolute; left: 64px; font-weight: 800; letter-spacing: -0.05em; }
.name span { display: block; white-space: nowrap; }
.home .name { top: 62px; left: 57px; font-size: 218px; line-height: 0.8; }
.case .name { top: 150px; width: 640px; font-size: ${nameSize(card.lines[0])}px; line-height: 0.9; }
.case .name span { white-space: normal; }
.bones { color: transparent; -webkit-text-stroke: 3px ${INSIDE.line}; }
.inside { position: absolute; inset: 0; background: ${INSIDE.bg}; clip-path: circle(${lens.r}px at ${lens.x}px ${lens.y}px); }
.inside img { position: absolute; left: ${lens.x - lens.r}px; top: ${lens.y - lens.r}px; width: ${lens.r * 2}px; height: ${lens.r * 2}px; object-fit: cover; object-position: left top; }
.ring { position: absolute; left: ${lens.x - lens.r}px; top: ${lens.y - lens.r}px; width: ${lens.r * 2}px; height: ${lens.r * 2}px; border-radius: 50%; box-shadow: 0 0 0 9px ${tone.fg}, 0 0 0 12px ${tone.bg}, 0 0 0 15px ${tone.fg}, 16px 24px 0 11px rgb(0 0 0 / 0.16); }
.sub { position: absolute; left: 64px; bottom: ${home ? 104 : 118}px; width: ${home ? 1000 : 600}px; font-size: ${home ? 42 : 36}px; font-weight: 500; line-height: 1.2; text-wrap: balance; }
footer { position: absolute; left: 64px; right: 64px; bottom: 44px; display: flex; justify-content: space-between; align-items: baseline; font-size: 28px; line-height: 1; }
footer b { font-weight: 700; }
</style></head><body class="${home ? 'home' : 'case'}">
<h1 class="name">${lines}</h1>
<div class="inside">${poster ? `<img src="${poster}">` : `<div class="name bones">${lines}</div>`}</div>
<div class="ring"></div>
<p class="sub">${escape(card.subtitle)}</p>
<footer><b>Abhay Yemekar</b><span>${escape(card.footer)}</span></footer>
</body></html>`
}

const vite = await createServer({ root, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' })
let cards
try {
  ;({ ogCards: cards } = await vite.ssrLoadModule('/src/entry-server.tsx'))
} finally {
  await vite.close()
}

mkdirSync(outDir, { recursive: true })
const work = mkdtempSync(join(tmpdir(), 'og-'))
try {
  for (const card of cards) {
    const html = join(work, `${card.slug}.html`)
    const raw = join(work, `${card.slug}.png`)
    writeFileSync(html, cardHtml(card))
    execFileSync(chrome, [
      '--headless=new',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--force-color-profile=srgb',
      '--allow-file-access-from-files',
      '--virtual-time-budget=4000',
      '--window-size=1200,630',
      `--screenshot=${raw}`,
      pathToFileURL(html).href,
    ], { stdio: 'ignore' })
    const out = join(outDir, `${card.slug}.png`)
    await sharp(raw).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(out)
    console.log(`og/${card.slug}.png`)
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
