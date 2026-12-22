import { checkMe, claims, type Claim } from '../data/claims'
import { profile } from '../data/profile'
import { sections } from '../data/sections'

function Quote({ claim }: { claim: Claim }) {
  const at = claim.quote.indexOf(claim.mark)
  return (
    <>
      {claim.quote.slice(0, at)}
      <mark>{claim.mark}</mark>
      {claim.quote.slice(at + claim.mark.length)}
    </>
  )
}

/**
 * "Check me": the visitor calls each claim true or made up, then sees the quote
 * that settles it, with a link to where it's written (src/data/claims.ts).
 *
 * The HTML holds every claim with its answer. With JavaScript, check.css shows
 * one claim at a time and hides its answer until src/client/check.ts reveals it.
 * Without it, this is a plain list of claims, verdicts and sources.
 */
export function CheckMe() {
  return (
    <section id={sections.check.id} aria-labelledby="check-heading" className="check" data-check>
      <div className="u-container check__grid">
        <div>
          <h2 id="check-heading" className="m-0 text-h2">
            {checkMe.heading}
          </h2>
          <p className="m-0 mt-5 max-w-[40ch] text-lede text-pretty">
            {checkMe.intro} <span data-js-only>{checkMe.how}</span>
          </p>
        </div>

        <ol className="check__list">
          {claims.map((claim, i) => {
            const id = `claim-${i + 1}`
            return (
              <li key={claim.say} className="claim" data-claim data-real={String(claim.real)} {...(i === 0 ? { 'data-now': '' } : {})}>
                <p className="u-meta m-0 text-fg-muted">
                  Claim {i + 1} of {claims.length}
                </p>
                <p id={id} className="claim__say">
                  {claim.say}
                </p>

                <div className="claim__ask" role="group" aria-labelledby={id} data-js-only>
                  <button type="button" className="u-btn u-btn--ghost" data-say="true">
                    True
                  </button>
                  <button type="button" className="u-btn u-btn--ghost" data-say="false">
                    Made up
                  </button>
                </div>

                <div className="claim__answer">
                  <p className="claim__stamp">{claim.real ? 'True' : 'Made up'}</p>
                  <div id={`${id}-why`}>
                    <p className="m-0 font-bold" data-verdict>
                      {claim.real ? 'It’s true.' : 'I made that one up.'}
                    </p>
                    <p className="m-0 mt-1.5">
                      “<Quote claim={claim} />”
                    </p>
                  </div>
                  <p className="u-meta m-0 mt-1 text-fg-muted">
                    Source:{' '}
                    <a href={claim.source.href} className="u-link py-1 text-fg">
                      {claim.source.label}
                    </a>
                  </p>
                  <button type="button" className="u-btn claim__next" aria-describedby={`${id}-why`} data-next data-js-only>
                    {i + 1 < claims.length ? 'Next claim' : 'See how you did'}
                  </button>
                </div>
              </li>
            )
          })}

          <li className="claim" data-check-end data-js-only>
            <p className="u-meta m-0 text-fg-muted">All {claims.length} checked</p>
            <p className="claim__say">
              You called <span data-score>0</span> of {claims.length}. {checkMe.end}
            </p>
            <div className="claim__ask">
              <button type="button" className="u-btn u-btn--ghost" data-again>
                Play again
              </button>
              <a href={profile.links.email} className="u-btn">
                Email me
              </a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}
