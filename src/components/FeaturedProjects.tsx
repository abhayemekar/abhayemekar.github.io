import { caseStudies } from '../data/caseStudies'
import { projectMedia } from '../data/media'
import { sections } from '../data/sections'
import { ForwardArrow } from './Icons'
import { vt } from '../lib/view-transition'
import { LinkRow } from './LinkRow'
import { MoreProjects } from './MoreProjects'
import { Poster } from './Poster'
import { SectionShell } from './SectionShell'

/**
 * The case studies as cards, then the smaller projects as a compact list. The
 * first study is the lead: from 768px it spans both columns, poster beside its
 * text, so five cards make one wide row and a 2×2 grid (one column on phones).
 * With a mouse and motion on, hovering a card plays its moving preview inside
 * the poster frame (src/client/motion/work-preview.ts).
 *
 * The full story lives on each case-study page, the CandidLens explainer
 * included.
 */
export function FeaturedProjects() {
  return (
    <SectionShell section={sections.work} aside={`${caseStudies.length} case studies`}>
      <ol className="m-0 grid list-none gap-x-8 gap-y-14 p-0 md:grid-cols-2 lg:gap-x-10" data-work-index>
        {caseStudies.map((study, i) => {
          const media = projectMedia[study.slug]
          const lead = i === 0
          return (
            <li
              key={study.slug}
              id={study.slug}
              aria-labelledby={`project-${study.slug}`}
              className={`work-card flex scroll-mt-24 flex-col ${lead ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-x-10' : ''}`}
              data-work-row={study.slug}
              {...(media?.preview ? { 'data-preview': media.preview.src, 'data-preview-type': media.preview.type } : {})}
              data-reveal
            >
              {media && (
                // The name below is the card's real link; this one only widens the target for pointers.
                <a
                  href={`/work/${study.slug}/`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`work-card__frame relative block overflow-hidden rounded-card border border-border bg-bg-elev ${lead ? 'md:col-span-7' : ''}`}
                  data-work-frame
                >
                  {/* The lead's poster takes 7 of 12 columns from 768px, the others half the container; else the viewport less its gutters. */}
                  <Poster
                    slug={study.slug}
                    sizes={
                      lead
                        ? '(min-width: 1360px) 730px, (min-width: 768px) 55vw, calc(100vw - 2.5rem)'
                        : '(min-width: 1360px) 620px, (min-width: 1024px) calc(50vw - 3.75rem), (min-width: 768px) calc(50vw - 2.25rem), calc(100vw - 2.5rem)'
                    }
                    eager={i < 2}
                  />
                </a>
              )}

              {/* For the lead, the text is its own column; otherwise this wrapper adds no box. */}
              <div className={lead ? 'flex flex-col md:col-span-5' : 'contents'}>
                <div className={`mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${lead ? 'md:mt-0' : ''}`}>
                  <h3 id={`project-${study.slug}`} className="work-title m-0 text-work">
                    <a href={`/work/${study.slug}/`} className="vt inline-block text-fg" style={vt(study.slug)}>
                      {study.name}
                    </a>
                  </h3>
                  <p className="u-meta m-0 text-fg-subtle">{study.period}</p>
                </div>
                <p className="u-meta m-0 mt-1.5 font-medium text-accent">{study.pattern}</p>
                <p className="m-0 mt-3 text-fg-muted">{study.summary}</p>

                {/* The case study on its own line, then the links out: the same two rows on every card. */}
                <div className="mt-auto flex flex-col items-start pt-3">
                  <a href={`/work/${study.slug}/`} className="u-meta u-tap gap-1.5 font-medium text-fg no-underline">
                    <span className="u-link">Read the case study</span>
                    <ForwardArrow />
                  </a>
                  <LinkRow links={study.links} />
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <MoreProjects />
    </SectionShell>
  )
}
