import { about } from '../data/about'
import { isTodo } from '../lib/todo'
import { sections } from '../data/sections'
import { SectionShell } from './SectionShell'
import { TodoMark } from './TodoMark'

const { portrait } = about
const srcSet = (ext: string) => portrait.widths.map((w) => `${portrait.src}-${w}.${ext} ${w}w`).join(', ')
/** The photo's column: five of twelve from 1024px, never wider than 26rem. */
const SIZES = '(min-width: 1024px) 26rem, (min-width: 480px) 22rem, calc(100vw - 3.25rem)'

/** His photo beside the opening line and the story. Education has its own section further down. */
export function About() {
  return (
    <SectionShell section={sections.about}>
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <figure className="portrait lg:col-span-5">
          <picture>
            <source type="image/avif" srcSet={srcSet('avif')} sizes={SIZES} />
            <source type="image/webp" srcSet={srcSet('webp')} sizes={SIZES} />
            <img
              src={`${portrait.src}-${portrait.width}.webp`}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </figure>

        <div className="lg:col-span-7 lg:self-center">
          <p className="m-0 max-w-[20ch] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
            {about.lede}
          </p>
          <div className="mt-6 grid max-w-(--container-prose) gap-4 text-fg-muted">
            {about.paragraphs.map((text) => (
              <p key={text} className="m-0">
                {text}
              </p>
            ))}
            {isTodo(about.personal) ? (
              import.meta.env.DEV && (
                <p className="m-0">
                  <TodoMark item={about.personal} />
                </p>
              )
            ) : (
              <p className="m-0">{about.personal}</p>
            )}
            <p className="m-0 font-semibold text-fg">{about.outside}</p>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
