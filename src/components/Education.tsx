import { education } from '../data/education'
import { sections } from '../data/sections'
import { SectionShell } from './SectionShell'

/** Degree, junior college and school, side by side from 900px. No certifications (owner's choice). */
export function Education() {
  return (
    <SectionShell section={sections.education}>
      <ol className="m-0 grid list-none gap-x-10 gap-y-8 p-0 min-[900px]:grid-cols-3">
        {education.map((school) => (
          <li key={school.institution} className="border-t-2 border-fg pt-5">
            <p className="m-0 text-fg-muted">{school.period}</p>
            <h3 className="m-0 mt-2 text-name">{school.qualification}</h3>
            <p className="m-0 mt-1.5">{school.institution}</p>
            {(school.place || school.grade) && (
              <p className="u-meta m-0 mt-1 text-fg-muted">{[school.place, school.grade].filter(Boolean).join(' · ')}</p>
            )}
            {school.highlight && <p className="m-0 mt-4 text-small text-fg-muted">{school.highlight}</p>}
          </li>
        ))}
      </ol>
    </SectionShell>
  )
}
