import { footer, profile } from '../data/profile'
import { sections } from '../data/sections'
import { ArrowUp, ExternalArrow, ForwardArrow } from './Icons'
import { ThemeToggle } from './ThemeToggle'

/**
 * Both are set when the page is prerendered, so every visitor sees the same
 * HTML. Each deploy is an update, so the build's date is the site's.
 */
const BUILT = new Date()
const YEAR = BUILT.getFullYear()
const UPDATED = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(BUILT)

const channels = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
  // Only once public/resume.pdf exists and resumeUrl points at it.
  ...(profile.resumeUrl ? [{ label: 'Resume (PDF)', href: profile.resumeUrl }] : []),
]

/**
 * The page's #contact, on the hero's colour: the offer in large type, the email
 * address, then the small print. On the home page it also says what the visitor
 * did ("Your visit"), counted in the page's memory only (src/client/footer.ts).
 */
export function Footer({ page }: { page: 'home' | 'case' }) {
  return (
    <footer id={sections.contact.id} aria-labelledby="contact-heading" className="footer" data-footer>
      <div className="u-container">
        <h2 id="contact-heading" className="footer__heading">
          {footer.heading}
        </h2>
        <p className="m-0 mt-6 max-w-[48ch] text-lede text-pretty">{footer.invite}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {/* mailto opens in place, so no target="_blank" (CLAUDE.md). */}
          <a href={profile.links.email} className="u-btn">
            {profile.email}
          </a>
          <button type="button" className="u-btn u-btn--ghost" data-copy={profile.email} data-js-only>
            Copy email
          </button>
          <span className="sr-only" role="status" data-copied />
        </div>

        <ul className="m-0 mt-5 flex list-none flex-wrap items-center gap-x-7 p-0">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a href={channel.href} target="_blank" rel="noopener noreferrer" className="u-tap gap-1.5 font-semibold text-fg no-underline">
                <span className="u-link">{channel.label}</span>
                <ExternalArrow />
              </a>
            </li>
          ))}
        </ul>

        {page === 'home' && (
          <p className="m-0 mt-8 max-w-[60ch] font-semibold" data-visit data-js-only>
            Your visit: nothing opened yet.
          </p>
        )}

        <div className="footer__small">
          <p>
            <strong>Privacy.</strong> {footer.privacy}
          </p>
          <p>
            <strong>Credits.</strong> {footer.credits}{' '}
            <a href={footer.repo} target="_blank" rel="noopener noreferrer" className="u-link">
              See the code
            </a>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p className="u-meta m-0">
            © {YEAR} {profile.name}. Designed and built by {profile.shortName}. Last updated {UPDATED}.
          </p>
          <div className="flex items-center gap-2">
            <a href={page === 'home' ? '#top' : '/'} className="u-meta u-tap gap-1.5 font-medium text-fg no-underline">
              <span className="u-link">{page === 'home' ? 'Back to top' : 'Home'}</span>
              {page === 'home' ? <ArrowUp /> : <ForwardArrow />}
            </a>
            {/* Phones only: the header has no room for the theme toggle below 640px. */}
            <span className="sm:hidden">
              <ThemeToggle />
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
