import type { CSSProperties } from 'react'
import { hero, profile } from '../data/profile'
import { ForwardArrow } from './Icons'

/** Where each of hero.inside's labels sits on the letters, in % of the headline's box. */
const CHIP_SPOTS = [
  [3, 15],
  [27, 32],
  [47, 12],
  [74, 28],
  [2, 62],
  [26, 82],
  [48, 62],
  [74, 66],
] as const

/** The role, one line per span. The space between keeps it "Full-stack AI Engineer" as plain text. */
function RoleLines() {
  return hero.roleLines.flatMap((line, i) => [
    i > 0 ? ' ' : '',
    <span key={line} data-line>
      {line}
    </span>,
  ])
}

/**
 * The first screen: the role across the full width, what he builds, where he
 * works, and the lens (src/client/lens.ts, src/styles/lens.css). The second
 * layer repeats the headline in the same place, as an outline with the tools it
 * is made of. It's hidden from assistive tech until "See inside" opens it.
 *
 * The name shows once, in the header. The <h1> still carries it for screen
 * readers and search, so the page's one heading says whose page this is. The
 * <h1> is the LCP element.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" data-hero className="hero">
      <div className="u-container hero__layer">
        <h1 id="hero-heading" className="hero__title" data-lens-title>
          <span className="sr-only">{profile.name}, </span>
          <RoleLines />
        </h1>

        <div className="hero__text">
          <p className="m-0 max-w-[46ch] text-lede text-pretty">
            {hero.headline} {hero.lede}
          </p>
          <p className="m-0 mt-3 max-w-[58ch] font-medium text-pretty">{hero.now}</p>
        </div>

        <div className="hero__actions mt-7 flex flex-wrap items-center gap-3">
          <a href={hero.primaryCta.href} className="u-btn">
            {hero.primaryCta.label}
            <ForwardArrow />
          </a>
          {/* mailto opens in place, so no target="_blank" (CLAUDE.md). */}
          <a href={hero.secondaryCta.href} className="u-btn u-btn--ghost">
            {hero.secondaryCta.label}
          </a>
          <button type="button" className="u-btn u-btn--ghost" aria-controls="hero-inside" data-lens-toggle>
            <span data-lens-label>See inside</span>
          </button>
        </div>
      </div>

      <div className="u-container pointer-events-none relative" aria-hidden="true">
        <p className="hero__hint">Move the lens over the words</p>
      </div>

      <div id="hero-inside" className="lens-inside" aria-hidden="true" data-lens-inside>
        <div className="u-container hero__layer">
          <div className="hero__title hero__title--bones">
            <span aria-hidden="true" className="contents">
              <RoleLines />
            </span>
            <ul className="hero__chips">
              {hero.inside.chips.map((chip, i) => {
                const [left, top] = CHIP_SPOTS[i] ?? [0, 0]
                return (
                  <li key={chip.text} style={{ '--left': `${left}%`, '--top': `${top}%` } as CSSProperties} {...(chip.kind ? { 'data-kind': chip.kind } : {})}>
                    {chip.text}
                  </li>
                )
              })}
            </ul>
          </div>
          <p className="hero__text m-0 max-w-[46ch] text-lede text-pretty">{hero.inside.note}</p>
        </div>
      </div>

      <div className="lens-ring" aria-hidden="true" />
    </section>
  )
}
