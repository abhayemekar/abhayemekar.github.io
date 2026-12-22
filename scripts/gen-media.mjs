/**
 * Generates the project media in public/media/<slug>/ from Abhay's own public
 * repos, cloned beside this one (../candidlens, ../ydirect, ...), and from
 * captures kept in docs/media-src when no clone has the image. The output is
 * committed, so CI never runs this.
 *
 *   npm run gen:media                 # sources under ..
 *   npm run gen:media -- candidlens   # one project only
 *   MEDIA_SRC=/path/to/clones npm run gen:media
 *
 * Each project gets a 16:10 poster at 640 and 1024 wide, as AVIF and WebP.
 * Crops are chosen by hand to leave out browser chrome, OS taskbars, dev-tool
 * badges and anything personal. Re-check a new source image for a phone
 * number, an address or a secret before adding it here.
 *
 * Never read from the private inksl_ay repo.
 */
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const root = resolve(import.meta.dirname, '..')
const src = resolve(root, process.env.MEDIA_SRC ?? '..')
const out = join(root, 'public', 'media')

const WIDTHS = [640, 1024]
const ASPECT = 10 / 16

/**
 * crop: a region of the source in its own pixels, or undefined for the whole frame.
 * pixel: the source is pixel art (PyTurbo's 720x400 screens). It's doubled with
 * nearest-neighbour first, so the smooth resize that follows keeps the glyphs crisp.
 * frames: several images joined into one animation, each shown for `delay` ms.
 */
// The debugger frame is a capture of the live app (2026-12-22): the repo's own
// manual-debugger.png still shows the look from before December.
const PYTURBO_SCREENS = ['pyturbo/docs/images/desktop.png', 'pyturbo/docs/images/menu-run.png', './docs/media-src/pyturbo-debugger.png', 'pyturbo/docs/images/colors.png']

const posters = [
  // The Run menu open over the blue desktop: Trace into, Step over and the rest.
  // The crop (in doubled pixels) keeps the left edge and its Py badge, and drops a little of the right.
  { slug: 'pyturbo', from: 'pyturbo/docs/images/menu-run.png', pixel: true, crop: { left: 0, top: 0, width: 1280, height: 800 } },
  {
    slug: 'candidlens',
    // Frame 13 of the demo: six criteria scored, the evidence marked in the resume.
    from: 'candidlens/docs/demo.gif',
    page: 13,
    crop: { left: 110, top: 52, width: 920, height: 575 },
  },
  {
    slug: 'searchscribe',
    // The studio's home hero, without the Next.js dev badge in the corner.
    from: 'SearchScribe_AI_Studio/screenshots/redesign-home-hero.png',
    crop: { left: 440, top: 190, width: 3000, height: 1875 },
  },
  {
    slug: 'forecastgpt',
    // The live app's "solution" section with its real sample-run card. The
    // repo's screenshots show the older FastAPI-only UI, so this was captured
    // from forecastgpt-financial-outlook-agent.onrender.com at 1440x900 in
    // headless Chrome on 2026-10-16 and kept in docs/media-src.
    from: './docs/media-src/forecastgpt-solution.png',
    crop: { left: 170, top: 50, width: 1100, height: 688 },
  },
  {
    slug: 'ydirect',
    // The hero of ydirect.tech, the product site. Captured at 1440x900 in headless
    // Chrome on 2026-10-21 and kept in docs/media-src; the crop leaves out the nav.
    from: './docs/media-src/ydirect-site-hero.png',
    crop: { left: 120, top: 90, width: 1200, height: 750 },
  },
]

/** Moving previews, played on hover only and never preloaded. */
const previews = [
  // Animated WebP from the CandidLens demo GIF (16 frames).
  { slug: 'candidlens', from: 'candidlens/docs/demo.gif', to: 'preview.webp', animated: true },
  // A scroll through the live ForecastGPT site, hero to sample report: 46 CDP
  // frames joined by sharp on 2026-10-16 (docs/media-src), served as-is.
  { slug: 'forecastgpt', from: './docs/media-src/forecastgpt-scroll.webp', to: 'preview.webp' },
  // yDirect's own product tour, served as-is (CC BY 4.0, Abhay's).
  { slug: 'ydirect', from: 'ydirect/assets/demo/ydirect-product-tour.webm', to: 'tour.webm' },
  // SearchScribe's workspace walkthrough (6 frames: article, SEO, HTML, sources, versions).
  { slug: 'searchscribe', from: 'SearchScribe_AI_Studio/screenshots/studio-workflow.gif', to: 'preview.webp', animated: true },
  // Four screens of the current build, 1.6 s each.
  { slug: 'pyturbo', frames: PYTURBO_SCREENS, delay: 1600, pixel: true, to: 'preview.webp', animated: true },
]

/**
 * Case-page films: a larger moving version for each case study's "In the
 * product" section, plus a still frame (`page`) shown until the motion layer
 * plays it, and instead of it when motion is paused or off. Films load only
 * when they scroll into view with motion on.
 */
const FILM_WIDTH = 960
const films = [
  { slug: 'candidlens', from: 'candidlens/docs/demo.gif', page: 0 },
  { slug: 'searchscribe', from: 'SearchScribe_AI_Studio/screenshots/studio-workflow.gif', page: 0 },
  // 20 frames of the live site, 900 wide, captured 2026-10-21 (docs/media-src), served as-is.
  { slug: 'forecastgpt', from: './docs/media-src/forecastgpt-scroll-900.webp', page: 0, copy: true },
  // The product tour as a GIF (82 frames); the still is "Search. 2 results.".
  { slug: 'ydirect', from: 'ydirect/assets/demo/ydirect-demo.gif', page: 45 },
  // The same four screens, larger; the still is the desktop.
  { slug: 'pyturbo', frames: PYTURBO_SCREENS, delay: 2200, pixel: true, page: 0 },
]

/** Case-page stills, 16:10 at 800 and 1280 wide. */
const STILL_WIDTHS = [800, 1280]
const stills = [
  // The studio's landing page ("Good writing takes shape."), without the dev badge.
  { slug: 'searchscribe', name: 'landing', from: 'SearchScribe_AI_Studio/screenshots/studio-editorial-4k.png', crop: { left: 192, top: 0, width: 3456, height: 2160 } },
  // A completed run over TCS filings on the live site, captured 2026-10-21.
  { slug: 'forecastgpt', name: 'report', from: './docs/media-src/forecastgpt-report.png', crop: { left: 180, top: 46, width: 1080, height: 675 } },
  // The Chrome Web Store screenshot for visual masking.
  { slug: 'ydirect', name: 'masking', from: 'ydirect/assets/screenshots/04-masking-1280x800.png' },
]

const kb = (file) => `${(statSync(file).size / 1024).toFixed(1)} KiB`
/** Clone folders that kept a repo's old name: CandidLens was cloned as hirelens. */
const OLD_CLONE_NAMES = { candidlens: 'hirelens' }

/** "./x" is inside this repo; anything else is under MEDIA_SRC. */
const source = (from) => {
  if (from.startsWith('./')) return join(root, from)
  const path = join(src, from)
  const [repo, ...rest] = from.split('/')
  return existsSync(path) || !OLD_CLONE_NAMES[repo] ? path : join(src, OLD_CLONE_NAMES[repo], ...rest)
}

/** An optional slug argument limits the run to one project. */
const only = process.argv[2]
const pick = (list) => (only ? list.filter((item) => item.slug === only) : list)

/** Doubles a pixel-art image with nearest-neighbour, as a PNG buffer. */
const doubled = async (path) => {
  const { width } = await sharp(path).metadata()
  return sharp(path).resize({ width: width * 2, kernel: 'nearest' }).png().toBuffer()
}

/** An entry's input for sharp: its path, or a buffer for pixel art and joined frames. */
const load = async (item) => {
  if (item.frames) {
    const frames = await Promise.all(item.frames.map((from) => (item.pixel ? doubled(source(from)) : source(from))))
    return sharp(frames, { join: { animated: true } })
      .webp({ lossless: true, delay: item.frames.map(() => item.delay), loop: 0 })
      .toBuffer()
  }
  return item.pixel ? doubled(source(item.from)) : source(item.from)
}

for (const poster of pick(posters)) {
  const dir = join(out, poster.slug)
  mkdirSync(dir, { recursive: true })
  const input = await load(poster)

  for (const width of WIDTHS) {
    const base = () => {
      let image = sharp(input, poster.page === undefined ? {} : { page: poster.page })
      if (poster.crop) image = image.extract(poster.crop)
      return image.resize({ width, height: Math.round(width * ASPECT), fit: 'cover', position: 'top' })
    }
    const avif = join(dir, `poster-${width}.avif`)
    const webp = join(dir, `poster-${width}.webp`)
    await base().avif({ quality: 52, effort: 6 }).toFile(avif)
    await base().webp({ quality: 74, effort: 6 }).toFile(webp)
    console.log(`${poster.slug} ${width}: avif ${kb(avif)}, webp ${kb(webp)}`)
  }
}

for (const preview of pick(previews)) {
  const dir = join(out, preview.slug)
  mkdirSync(dir, { recursive: true })
  const input = await load(preview)
  const target = join(dir, preview.to)

  if (preview.animated) {
    await sharp(input, { animated: true })
      .resize({ width: 640 })
      .webp({ quality: 62, effort: 6, loop: 0 })
      .toFile(target)
  } else {
    copyFileSync(input, target)
  }
  console.log(`${preview.slug} ${preview.to}: ${kb(target)}`)
}

for (const film of pick(films)) {
  const dir = join(out, film.slug)
  mkdirSync(dir, { recursive: true })
  const input = await load(film)
  const target = join(dir, 'film.webp')
  if (film.copy) copyFileSync(input, target)
  else
    await sharp(input, { animated: true })
      .resize({ width: FILM_WIDTH })
      .webp({ quality: 58, effort: 6, loop: 0 })
      .toFile(target)
  const { width, pageHeight, height } = await sharp(target, { animated: true }).metadata()
  for (const w of [640, FILM_WIDTH]) {
    const still = () => sharp(input, { page: film.page }).resize({ width: w })
    await still().avif({ quality: 52, effort: 6 }).toFile(join(dir, `film-${w}.avif`))
    await still().webp({ quality: 74, effort: 6 }).toFile(join(dir, `film-${w}.webp`))
  }
  console.log(`${film.slug} film.webp ${width}x${pageHeight ?? height}: ${kb(target)}; still ${kb(join(dir, `film-${FILM_WIDTH}.avif`))}`)
}

for (const still of pick(stills)) {
  const dir = join(out, still.slug)
  mkdirSync(dir, { recursive: true })
  for (const width of STILL_WIDTHS) {
    const base = () => {
      let image = sharp(source(still.from))
      if (still.crop) image = image.extract(still.crop)
      return image.resize({ width, height: Math.round(width * ASPECT), fit: 'cover', position: 'top' })
    }
    const avif = join(dir, `${still.name}-${width}.avif`)
    await base().avif({ quality: 52, effort: 6 }).toFile(avif)
    await base().webp({ quality: 74, effort: 6 }).toFile(join(dir, `${still.name}-${width}.webp`))
    console.log(`${still.slug} ${still.name} ${width}: avif ${kb(avif)}`)
  }
}
