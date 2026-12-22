import { caseStudies, type CaseStudy } from '../data/caseStudies'
import { sections } from '../data/sections'
import { vt } from '../lib/view-transition'
import { ForwardArrow } from './Icons'
import { LinkRow } from './LinkRow'
import { MoreProjects } from './MoreProjects'
import { Poster } from './Poster'
import { SectionShell } from './SectionShell'

/** The nodes of the study's own architecture diagram that its tile shows, in order. */
function insideSteps(study: CaseStudy) {
  return study.tile.steps.map((id) => {
    const node = study.architecture.diagram.nodes.find((candidate) => candidate.id === id)
    if (!node) throw new Error(`${study.name}: tile step "${id}" is not in its diagram`)
    return node
  })
}

/**
 * One case study as a tile with its own ground. The screenshot has a second
 * layer with the main steps of the real architecture diagram: the lens shows it
 * under the mouse, and "See inside" opens it (src/client/lens.ts). The full
 * diagram and the full story are on the case-study page.
 */
function Tile({ study, eager }: { study: CaseStudy; eager: boolean }) {
  const href = `/work/${study.slug}/`
  const insideId = `inside-${study.slug}`

  return (
    <li id={study.slug} aria-labelledby={`project-${study.slug}`} className="tile tone" data-tone={study.tile.tone} data-tile>
      <div className="tile__frame" data-lens-frame>
        {/* The name below is the tile's real link; this one only widens the target for pointers. */}
        <a href={href} tabIndex={-1} aria-hidden="true" className="tile__shot">
          <Poster slug={study.slug} sizes="(min-width: 1360px) 740px, (min-width: 900px) 55vw, 112vw" eager={eager} />
        </a>
        <div id={insideId} className="lens-inside tile__inside" aria-hidden="true" data-lens-inside>
          <p className="tile__pattern">{study.pattern}</p>
          <ol className="tile__steps" aria-label={`${study.name}: the main steps`}>
            {insideSteps(study).map((node) => (
              <li key={node.id} data-kind={node.kind} {...(node.hot ? { 'data-hot': '' } : {})}>
                {node.title}
                {node.sub && <small>{node.sub}</small>}
              </li>
            ))}
          </ol>
        </div>
        <div className="lens-ring" aria-hidden="true" />
      </div>

      <div className="tile__text">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 id={`project-${study.slug}`} className="m-0 text-work">
            <a href={href} className="vt tile__name" style={vt(study.slug)}>
              {study.name}
            </a>
          </h3>
          <p className="u-meta m-0 text-fg-muted">{study.period}</p>
        </div>
        <p className="m-0 mt-2 max-w-[58ch] text-pretty">{study.summary}</p>
        <p className="m-0 mt-2 max-w-[58ch] text-small font-semibold text-pretty">Built with {study.glance.stack.join(', ')}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
          <button type="button" className="u-btn u-btn--ghost u-btn--small" aria-controls={insideId} data-lens-toggle>
            <span data-lens-label>See inside</span>
            <span className="sr-only"> {study.name}</span>
          </button>
          <a href={href} className="u-tap gap-1.5 font-semibold text-fg no-underline">
            <span className="u-link">
              Read the case study<span className="sr-only">: {study.name}</span>
            </span>
            <ForwardArrow />
          </a>
        </div>
        <LinkRow links={study.links} />
      </div>
    </li>
  )
}

/**
 * The case studies as five tiles of different sizes and colours, then the
 * smaller projects as a compact list.
 */
export function FeaturedProjects() {
  return (
    <SectionShell
      section={sections.work}
      aside={<span data-js-only>Pass the lens over a screenshot, or press See inside, to see how it works.</span>}
    >
      <ol className="tiles">
        {caseStudies.map((study, i) => (
          <Tile key={study.slug} study={study} eager={i < 2} />
        ))}
      </ol>

      <MoreProjects />
    </SectionShell>
  )
}
