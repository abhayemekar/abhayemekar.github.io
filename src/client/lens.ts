/**
 * The lens (src/styles/lens.css): a circle cut into an "inside" layer that
 * follows the pointer, and a "See inside" button that opens it all the way.
 * The hero has one that waits on the headline; each project tile has one that
 * shows only while the mouse is over its screenshot.
 *
 * It answers the visitor, so it works with reduced motion too: the circle then
 * jumps instead of gliding, and the hero's opening roll is skipped. The buttons
 * are the keyboard and touch way in.
 */
type Lens = { x: number; y: number; r: number }

const gliding = () => document.documentElement.dataset.motion === 'on'

/** Moves a box's circle: --x, --y and --r, eased while motion is on. */
function circle(box: HTMLElement) {
  const now: Lens = { x: 0, y: 0, r: 0 }
  const to: Lens = { x: 0, y: 0, r: 0 }
  let frame = 0

  const step = () => {
    const ease = gliding() ? 0.18 : 1
    let distance = 0
    for (const key of ['x', 'y', 'r'] as const) {
      now[key] += (to[key] - now[key]) * ease
      distance = Math.max(distance, Math.abs(to[key] - now[key]))
    }
    if (distance < 0.4) Object.assign(now, to)
    for (const key of ['x', 'y', 'r'] as const) box.style.setProperty(`--${key}`, `${now[key].toFixed(1)}px`)
    frame = distance < 0.4 ? 0 : requestAnimationFrame(step)
  }

  return (next: Partial<Lens>, jump = false) => {
    Object.assign(to, next)
    if (jump) Object.assign(now, to)
    frame ||= requestAnimationFrame(step)
  }
}

/** Big enough to uncover the whole box from any point in it. */
const whole = (box: HTMLElement) => Math.hypot(box.clientWidth, box.clientHeight)

/** Once open, the inside is real content, so assistive tech gets it too. */
function setInside(inside: HTMLElement, toggle: HTMLElement, open: boolean) {
  inside.setAttribute('aria-hidden', String(!open))
  const label = toggle.querySelector('[data-lens-label]')
  if (label) label.textContent = open ? 'See outside' : 'See inside'
}

function initHero(hero: HTMLElement) {
  const title = hero.querySelector<HTMLElement>('[data-lens-title]')
  const inside = hero.querySelector<HTMLElement>('[data-lens-inside]')
  const toggle = hero.querySelector<HTMLButtonElement>('[data-lens-toggle]')
  const actions = toggle?.parentElement
  if (!title || !inside || !toggle || !actions) return

  const move = circle(hero)
  const isOpen = () => hero.dataset.lens === 'open'
  let held = false

  const radius = () => Math.max(62, Math.min(185, hero.clientWidth * 0.12))

  /** Where the lens waits: over the end of the headline, on two of the labels. */
  const home = (): Lens => {
    const box = title.getBoundingClientRect()
    const frame = hero.getBoundingClientRect()
    return {
      x: box.left - frame.left + box.width * 0.82,
      y: box.top - frame.top + box.height * 0.55,
      r: radius(),
    }
  }

  const letGo = () => {
    held = false
    if (!isOpen()) move(home())
  }

  // Over the words it follows. Near the buttons it goes home, so it never hides
  // the thing you are about to press.
  const follow = (event: PointerEvent) => {
    if (isOpen()) return
    if (event.clientY > actions.getBoundingClientRect().top - 16) return letGo()
    const box = hero.getBoundingClientRect()
    held = true
    hero.dataset.lens = 'used'
    move({ x: event.clientX - box.left, y: event.clientY - box.top, r: radius() })
  }
  hero.addEventListener('pointermove', follow)
  hero.addEventListener('pointerdown', follow)
  hero.addEventListener('pointerleave', letGo)

  toggle.addEventListener('click', () => {
    const open = !isOpen()
    hero.dataset.lens = open ? 'open' : 'used'
    setInside(inside, toggle, open)
    move(open ? { r: whole(hero) } : home())
  })

  window.addEventListener('resize', () => {
    if (isOpen()) move({ r: whole(hero) }, true)
    else if (!held) move(home(), true)
  })

  // The one entrance: the lens opens over "Full" and rolls to its place.
  void document.fonts.ready.then(() => {
    if (held || isOpen()) return
    hero.dataset.lens = 'ready'
    const end = home()
    if (!gliding()) return move(end, true)
    const box = title.getBoundingClientRect()
    const left = box.left - hero.getBoundingClientRect().left
    move({ x: left + box.width * 0.12, y: end.y - box.height * 0.3, r: 0 }, true)
    setTimeout(() => !held && !isOpen() && move({ x: left + box.width * 0.3, r: end.r }), 150)
    setTimeout(() => !held && !isOpen() && move(home()), 800)
  })
}

function initTile(tile: HTMLElement) {
  const frame = tile.querySelector<HTMLElement>('[data-lens-frame]')
  const inside = tile.querySelector<HTMLElement>('[data-lens-inside]')
  const toggle = tile.querySelector<HTMLButtonElement>('[data-lens-toggle]')
  if (!frame || !inside || !toggle) return

  const move = circle(frame)
  const is = (state: string) => frame.dataset.lens === state

  // For the footer's "Your visit". Opening it counts, and so does lingering with
  // the lens; the mouse merely passing over doesn't.
  const looked = () => document.dispatchEvent(new CustomEvent('visit', { detail: `project:${tile.id}` }))
  let linger = 0

  // Mouse and pen only: a finger on the screenshot is scrolling or tapping its link.
  const follow = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || is('open')) return
    const box = frame.getBoundingClientRect()
    const at = { x: event.clientX - box.left, y: event.clientY - box.top }
    if (!is('live')) {
      move({ ...at, r: 0 }, true)
      linger = window.setTimeout(looked, 600)
    }
    frame.dataset.lens = 'live'
    move({ ...at, r: Math.min(130, box.width * 0.24) })
  }
  frame.addEventListener('pointermove', follow)
  frame.addEventListener('pointerleave', () => {
    clearTimeout(linger)
    if (!is('live')) return
    frame.dataset.lens = 'ready'
    move({ r: 0 })
  })

  toggle.addEventListener('click', () => {
    const open = !is('open')
    frame.dataset.lens = open ? 'open' : 'ready'
    setInside(inside, toggle, open)
    if (open) looked()
    if (open) move({ x: frame.clientWidth / 2, y: frame.clientHeight / 2, r: 0 }, true)
    move({ r: open ? whole(frame) : 0 })
  })

  window.addEventListener('resize', () => is('open') && move({ r: whole(frame) }, true))
}

export function initLenses() {
  const hero = document.querySelector<HTMLElement>('[data-hero]')
  if (hero) initHero(hero)
  document.querySelectorAll<HTMLElement>('[data-tile]').forEach(initTile)
}
