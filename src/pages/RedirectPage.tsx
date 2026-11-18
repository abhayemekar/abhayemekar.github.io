import { Footer } from '../components/Footer'
import { ForwardArrow } from '../components/Icons'
import { Nav } from '../components/Nav'
import { SkipLink } from '../components/SkipLink'

/**
 * Served at a renamed project's old URL. The head's meta refresh moves the
 * visitor on at once; this body is what shows if that's blocked or slow, and it
 * gives the link to follow.
 */
export function RedirectPage({ from, to, href }: { from: string; to: string; href: string }) {
  return (
    <>
      <SkipLink />
      <Nav page="other" />
      <main id="main" className="u-container py-16 lg:py-24">
        <h1 className="m-0 max-w-[20ch] text-title">
          {from} is now {to}.
        </h1>
        <p className="mt-6 max-w-[48ch] text-lede text-fg-muted">The case study moved with it.</p>
        <a href={href} className="u-btn mt-8">
          Read the {to} case study
          <ForwardArrow />
        </a>
      </main>
      <Footer page="case" />
    </>
  )
}
