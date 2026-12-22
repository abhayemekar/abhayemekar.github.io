import { caseStudyBySlug } from './caseStudies'
import { education } from './education'
import { experience } from './experience'

/**
 * "Check me": claims about the work, some true and some made up, each answered
 * by a quote that is already on the site.
 *
 * `quote` is copied word for word from the page `source` links to, and `mark`
 * is the part of it that settles the claim. Both are checked below when the site
 * is built, so a claim can't outlive its evidence: if the text it quotes is
 * edited, the build fails.
 */
export type Claim = {
  say: string
  real: boolean
  quote: string
  mark: string
  source: { label: string; href: string }
}

/** A study's text as its own page shows it. The tile summary and share-card copy aren't on that page. */
const casePage = (slug: string) => {
  const study = caseStudyBySlug(slug)
  if (!study) throw new Error(`claims: no case study "${slug}"`)
  const { summary, pattern, tile, og, ...shown } = study
  return shown
}

const fromCase = (slug: string, name: string) => ({ page: casePage(slug), source: { label: `${name} case study`, href: `/work/${slug}/` } })

const entries: (Claim & { page: unknown })[] = [
  {
    say: 'CandidLens will show a score even when its quote isn’t in the resume.',
    real: false,
    quote: 'A sound judgement with a paraphrased quote is set to 0 and sent to a human.',
    mark: 'set to 0 and sent to a human',
    ...fromCase('candidlens', 'CandidLens'),
  },
  {
    say: 'PyTurbo runs your Python without sending it to a server.',
    real: true,
    quote: 'Python runs on the visitor’s own machine, so there is no server to pay for.',
    mark: 'Python runs on the visitor’s own machine',
    ...fromCase('pyturbo', 'PyTurbo'),
  },
  {
    say: 'yDirect needs permission to read every site you visit.',
    real: false,
    quote: 'Eight Chrome permissions, each with a published reason, and no host permission',
    mark: 'no host permission',
    ...fromCase('ydirect', 'yDirect'),
  },
  {
    say: 'In ForecastGPT, the model finds the revenue figure in the PDF.',
    real: false,
    quote: 'The model interprets numbers; it never has to find them.',
    mark: 'it never has to find them',
    ...fromCase('forecastgpt', 'ForecastGPT'),
  },
  {
    say: 'I’ve worked on two Mahindra cars, the BE 6 and the XEV 9E.',
    real: true,
    quote: 'Mahindra & Mahindra · BE 6 and XEV 9E',
    mark: 'BE 6 and XEV 9E',
    page: experience,
    source: { label: 'Experience, Tata Elxsi', href: '#experience' },
  },
  {
    say: 'SearchScribe lets the model write the page’s HTML.',
    real: false,
    quote: 'The model never writes HTML and never retypes a source.',
    mark: 'The model never writes HTML',
    ...fromCase('searchscribe', 'SearchScribe'),
  },
  {
    say: 'I came first in the second year of my B.Tech.',
    real: true,
    quote: '1st rank in second-year B.Tech, with a 9.88 SGPA.',
    mark: '1st rank in second-year B.Tech',
    page: education,
    source: { label: 'Education', href: '#education' },
  },
]

for (const { say, quote, mark, page, source } of entries) {
  if (!JSON.stringify(page).includes(quote)) throw new Error(`claims: "${say}" quotes text that isn't in ${source.label}`)
  if (!quote.includes(mark)) throw new Error(`claims: the marked part of "${say}" isn't in its quote`)
}

export const claims: Claim[] = entries.map(({ page, ...claim }) => claim)

export const checkMe = {
  heading: 'Don’t take my word for it',
  intro: 'Seven claims about my work. Some are made up.',
  /** Shown only while the game is running (it needs JavaScript). */
  how: 'Call each one, and the page shows you the source.',
  end: 'CandidLens works the same way: a score counts only when the source backs it.',
}
