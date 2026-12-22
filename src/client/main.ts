/**
 * The JavaScript every page loads. Every page arrives as complete HTML from the
 * prerender, so this only adds behaviour, and the site works fully without it:
 * - the theme toggle and the nav's current section
 * - the lens on the hero and the project tiles, a separate chunk loaded after first paint
 * - "Check me", the skills stack and the footer, one small chunk each
 * - the CandidLens explainer and the case-page films, separate chunks, where
 *   the page has them
 * - the motion layer (src/client/motion) on the case-study pages, loaded after
 *   first paint when <html data-motion="on">, which follows the OS
 *   reduced-motion setting
 */
import '../styles/globals.css'
import { initActiveSection } from './active-section'
import { initThemeToggle } from './theme'

initThemeToggle()
initActiveSection()

// A mouse click on a link that opens a new tab leaves it focused, and Chrome
// redraws its focus ring when you come back to this tab. Keyboard activation
// (detail 0) keeps focus where it is, so keyboard users don't lose their place.
document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a[target="_blank"]') : null
  if (link instanceof HTMLElement && event.detail > 0) link.blur()
})

const explainer = document.querySelector<HTMLElement>('[data-explainer]')
if (explainer) void import('./explainer').then(({ initExplainer }) => initExplainer(explainer))

const films = [...document.querySelectorAll<HTMLElement>('[data-film]')]
if (films.length) void import('./films').then(({ initFilms }) => initFilms(films))

const root = document.documentElement

const animated = document.querySelector('[data-wipe], svg[data-diagram]') !== null
let layer: Promise<typeof import('./motion/boot')> | undefined
const syncMotion = () => {
  if (animated && root.dataset.motion === 'on') void (layer ??= import('./motion/boot')).then((motion) => motion.start())
  else void layer?.then((motion) => motion.stop())
}

// The OS setting can change while the page is open: follow it.
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
reduce.addEventListener('change', () => {
  root.dataset.motion = reduce.matches ? 'paused' : 'on'
  syncMotion()
})

/** After load and an idle moment, so the layer never competes with first paint. */
const afterFirstPaint = (run: () => void) => {
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1200 }) : setTimeout(run, 200))
  if (document.readyState === 'complete') idle()
  else window.addEventListener('load', idle, { once: true })
}
if (root.dataset.motion === 'on') afterFirstPaint(syncMotion)

// The lens answers the pointer, so it loads whatever the motion setting.
const check = document.querySelector<HTMLElement>('[data-check]')
if (check) {
  afterFirstPaint(() =>
    import('./check').then(
      ({ initCheck }) => initCheck(check),
      // The game can't run, so show the claims with their answers instead.
      () => check.setAttribute('data-check', 'open'),
    ),
  )
}

const skills = document.querySelector<HTMLElement>('[data-skills]')
if (skills) afterFirstPaint(() => void import('./skills').then(({ initSkills }) => initSkills(skills)))

const footer = document.querySelector<HTMLElement>('[data-footer]')
if (footer) afterFirstPaint(() => void import('./footer').then(({ initFooter }) => initFooter(footer)))

if (document.querySelector('[data-lens-toggle]')) afterFirstPaint(() => void import('./lens').then(({ initLenses }) => initLenses()))
