/**
 * Checks every link on the live site: its own pages, files and #anchors, and
 * every outside address.
 *
 *   npm run check:links                          # the live site
 *   npm run check:links -- http://localhost:4173 # a local preview
 *
 * .github/workflows/links.yml runs it weekly. Five of the projects sit on free
 * hosting, so this is how a dead demo gets noticed before a visitor finds it.
 *
 * A link fails only on a clear answer that it's gone (404, 410, 5xx, no such
 * host, or a timeout), tried three times. Sites that turn robots away get
 * reported as "not checkable" and don't fail the run.
 */
const DEFAULT_SITE = 'https://abhayemekar.me'
const site = new URL(process.argv[2] ?? DEFAULT_SITE).origin

/** These refuse automated visitors whatever the page's state (npm 403, LinkedIn 999). */
const NO_ROBOTS = /(^|\.)(linkedin\.com|npmjs\.com)$/
/** Free instances sleep, and the first request wakes them: allow for that. */
const TIMEOUT_MS = 100_000
const TRIES = 3

const UA = 'Mozilla/5.0 (compatible; link-check)'
const pause = (ms) => new Promise((done) => setTimeout(done, ms))

async function get(url) {
  const response = await fetch(url, { redirect: 'follow', headers: { 'user-agent': UA, accept: '*/*' }, signal: AbortSignal.timeout(TIMEOUT_MS) })
  return response
}

/** Pages come from the sitemap, plus the 404 page's own links and the old addresses it can't list. */
const sitemap = await (await get(`${site}/sitemap.xml`)).text()
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(new URL(match[1]).pathname, site).href)
if (pages.length === 0) throw new Error(`No pages in ${site}/sitemap.xml`)

/** url → the pages it appears on. */
const links = new Map()
const ids = new Map()
for (const page of pages) {
  const html = await (await get(page)).text()
  ids.set(page, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])))
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const href = raw.replaceAll('&amp;', '&')
    if (/^(mailto|tel|data):/.test(href)) continue
    const url = new URL(href, page)
    // The canonical and share tags always name the live address; check them here as this site's.
    if (url.origin === DEFAULT_SITE) url.host = new URL(site).host
    if (url.origin.replace(/^https/, 'http') === site.replace(/^https/, 'http')) url.protocol = new URL(site).protocol
    if (!links.has(url.href)) links.set(url.href, new Set())
    links.get(url.href).add(new URL(page).pathname)
  }
}

async function check(href) {
  const url = new URL(href)
  if (url.origin === site && url.hash) {
    const target = ids.get(url.origin + url.pathname)
    if (target && !target.has(decodeURIComponent(url.hash.slice(1)))) return { bad: `no #${url.hash.slice(1)} on that page` }
  }
  url.hash = ''
  if (NO_ROBOTS.test(url.hostname)) return { skipped: true }

  let last = ''
  for (let attempt = 1; attempt <= TRIES; attempt++) {
    try {
      const response = await get(url.href)
      await response.body?.cancel()
      if (response.ok) return {}
      last = `HTTP ${response.status}`
      if ([401, 403, 429, 999].includes(response.status)) return { skipped: true, note: last }
      if ([404, 410].includes(response.status)) return { bad: last }
    } catch (error) {
      last = error.name === 'TimeoutError' ? `no answer in ${TIMEOUT_MS / 1000} s` : (error.cause?.code ?? error.message)
    }
    if (attempt < TRIES) await pause(attempt * 5000)
  }
  return { bad: last }
}

const queue = [...links.keys()]
const failed = []
const skipped = []
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let href = queue.shift(); href; href = queue.shift()) {
      const result = await check(href)
      if (result.bad) failed.push(`${href}\n      ${result.bad}, linked from ${[...links.get(href)].join(', ')}`)
      if (result.skipped) skipped.push(`${href}${result.note ? ` (${result.note})` : ''}`)
    }
  }),
)

console.log(`${pages.length} pages, ${links.size} links on ${site}`)
if (skipped.length > 0) console.log(`\nNot checkable from a script, look now and then:\n${skipped.map((line) => `  - ${line}`).join('\n')}`)
if (failed.length > 0) {
  console.error(`\nBroken:\n${failed.map((line) => `  - ${line}`).join('\n')}`)
  process.exit(1)
}
console.log('\nlinks: ok')
