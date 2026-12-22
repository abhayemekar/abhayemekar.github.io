import { layers, places } from '../data/skills'
import { sections } from '../data/sections'

/**
 * Skills as a stack: six coloured layers of one app, cut open. It reads as a
 * plain list, so a tool can be found at a glance. Pressing one shows where it was
 * used, with links (src/client/skills.ts). The projects carry the fuller answer
 * in their "Built with" lines.
 */
export function Skills() {
  return (
    <section id={sections.skills.id} aria-labelledby="skills-heading" className="pt-16 lg:pt-24" data-skills={JSON.stringify(places)}>
      <div className="u-container mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:mb-10">
        <h2 id="skills-heading" className="m-0 text-h2">
          {sections.skills.label}
        </h2>
        <p className="m-0 text-small text-fg-subtle">
          A full stack, top to bottom. <span data-js-only>Pick a tool to see where I used it.</span>
        </p>
      </div>

      {layers.map((layer) => (
        <div key={layer.name} className="layer tone" data-tone={layer.tone} data-layer>
          <div className="u-container layer__grid">
            <h3 className="layer__name">{layer.name}</h3>
            <ul className="layer__tools">
              {layer.tools.map((tool) => (
                <li key={tool.name}>
                  {tool.in || tool.note ? (
                    <button
                      type="button"
                      className="layer__tool"
                      {...(tool.in ? { 'data-in': tool.in.join('|') } : {})}
                      {...(tool.note ? { 'data-note': tool.note } : {})}
                    >
                      {tool.name}
                    </button>
                  ) : (
                    <span className="layer__tool">{tool.name}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="layer__where" aria-live="polite" data-where />
          </div>
        </div>
      ))}
    </section>
  )
}
