/**
 * The hero's lens (src/styles/lens.css): a circle cut into the "inside" layer
 * that follows the pointer, and a button that opens it all the way.
 *
 * It answers the visitor, so it works with reduced motion too: the circle then
 * jumps instead of gliding, and the opening roll is skipped. The button is the
 * keyboard and touch way in.
 */
type Lens = { x: number; y: number; r: number }

const gliding = () => document.documentElement.dataset.motion === 'on'

export function initLens(hero: HTMLElement) {
  const title = hero.querySelector<HTMLElement>('[data-lens-title]')
  const inside = hero.querySelector<HTMLElement>('[data-lens-inside]')
  const toggle = hero.querySelector<HTMLButtonElement>('[data-lens-toggle]')
  const actions = toggle?.parentElement
  if (!title || !inside || !toggle || !actions) return

  const now: Lens = { x: 0, y: 0, r: 0 }
  const to: Lens = { x: 0, y: 0, r: 0 }
  let frame = 0
  let held = false

  const paint = () => {
    hero.style.setProperty('--x', `${now.x.toFixed(1)}px`)
    hero.style.setProperty('--y', `${now.y.toFixed(1)}px`)
    hero.style.setProperty('--r', `${now.r.toFixed(1)}px`)
  }

  const step = () => {
    const ease = gliding() ? 0.18 : 1
    let distance = 0
    for (const key of ['x', 'y', 'r'] as const) {
      now[key] += (to[key] - now[key]) * ease
      distance = Math.max(distance, Math.abs(to[key] - now[key]))
    }
    if (distance < 0.4) Object.assign(now, to)
    paint()
    frame = distance < 0.4 ? 0 : requestAnimationFrame(step)
  }

  const move = (next: Partial<Lens>, jump = false) => {
    Object.assign(to, next)
    if (jump) Object.assign(now, to)
    frame ||= requestAnimationFrame(step)
  }

  const radius = () => Math.max(62, Math.min(185, hero.clientWidth * 0.12))

  /** Where the lens waits: over the end of the headline, on two of the labels. */
  const home = (): Lens => {
    const box = title.getBoundingClientRect()
    const frameBox = hero.getBoundingClientRect()
    return {
      x: box.left - frameBox.left + box.width * 0.82,
      y: box.top - frameBox.top + box.height * 0.55,
      r: radius(),
    }
  }

  const isOpen = () => hero.dataset.lens === 'open'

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
    // Once open it's real content, so assistive tech gets it too.
    inside.setAttribute('aria-hidden', String(!open))
    toggle.textContent = open ? 'See outside' : 'See inside'
    move(open ? { r: Math.hypot(hero.clientWidth, hero.clientHeight) } : home())
  })

  window.addEventListener('resize', () => {
    if (!held && !isOpen()) move(home(), true)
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
