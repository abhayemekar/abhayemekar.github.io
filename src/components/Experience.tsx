import { experience } from '../data/experience'
import { isTodo } from '../lib/todo'
import { TodoMark } from './TodoMark'
import { sections } from '../data/sections'
import { SectionShell } from './SectionShell'

/**
 * The jobs as plain rows, newest first: dates on the left from 900px, then the
 * role, the company and what was done. A calm section, for reading.
 */
export function Experience() {
  return (
    <SectionShell section={sections.experience}>
      <ol className="m-0 list-none p-0">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-x-10 gap-y-1 border-t-2 border-fg py-7 min-[900px]:grid-cols-[15rem_1fr] lg:py-9">
            <p className="m-0 text-fg-muted min-[900px]:pt-0.5">
              {job.start} – {job.end}
            </p>

            <div className="max-w-[46rem]">
              <h3 className="m-0 text-name">
                {job.role}, {job.company}
              </h3>
              <p className="u-meta m-0 mt-1 text-fg-muted">
                {job.location} · {job.arrangement}
              </p>
              <p className="m-0 mt-4 font-medium">{job.summary}</p>
              <ul className="mt-3 mb-0 list-disc space-y-1.5 pl-5 text-fg-muted marker:text-mark">
                {job.bullets.map((bullet) =>
                  isTodo(bullet) ? (
                    import.meta.env.DEV && (
                      <li key={bullet.todo}>
                        <TodoMark item={bullet} />
                      </li>
                    )
                  ) : (
                    <li key={bullet}>{bullet}</li>
                  ),
                )}
              </ul>

              {job.client && (
                <div className="mt-6 rounded-card bg-bg-2 px-5 py-5 sm:px-6">
                  <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-bold">Client: {job.client.name}</span>
                    <span className="u-meta text-fg-muted">{job.client.period}</span>
                  </p>
                  <ul className="mt-2 mb-0 list-disc space-y-1 pl-5 text-fg-muted marker:text-mark">
                    {job.client.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="u-meta mt-3 mb-0 text-fg-muted">{job.client.note}</p>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  )
}
