import { proof } from '../data/profile'

/**
 * One large sentence straight after the hero, with its two figures linked to
 * where they come from, and the dates and sample size under it.
 */
export function Proof() {
  return (
    <section aria-label="In short" className="bg-bg-2 py-12 lg:py-20">
      <div className="u-container">
        <p className="proof__text">
          {proof.sentence.map((part) => {
            if (typeof part === 'string') return part
            const external = part.href.startsWith('http')
            return (
              <a
                key={part.href}
                href={part.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="u-evidence"
              >
                {part.text}
              </a>
            )
          })}
        </p>
        <p className="u-meta m-0 mt-5 max-w-[70ch] text-fg-muted">{proof.source}</p>
      </div>
    </section>
  )
}
