/**
 * Personal details, hero copy and site metadata.
 *
 * PRIVACY: phone number and home address must never appear in this repo:
 * not in source, markup, metadata, or commit history. Email only. Location is
 * city-level.
 */

const EMAIL = 'abhay.s.yemekar@gmail.com'
/**
 * The site's one address: canonical URLs, Open Graph, JSON-LD, sitemap,
 * robots.txt, llms.txt, CNAME and the share-card footers all derive from it.
 * If the custom domain lapses, set 'https://abhayemekar.github.io' and remove
 * the custom domain in the repo's Pages settings (CLAUDE.md, Deploy).
 */
const SITE_URL = 'https://abhayemekar.me'

export const profile = {
  name: 'Abhay Yemekar',
  shortName: 'Abhay',
  /** How Abhay presents himself. His job title at Translytics is stated separately. */
  role: 'Full-stack AI engineer',
  /** The actual title, used wherever a title is stated as fact (JSON-LD, Experience). */
  jobTitle: 'Software Engineer',
  company: 'Translytics',
  city: 'Pune',
  location: 'Pune, Maharashtra, India',
  email: EMAIL,
  siteUrl: SITE_URL,

  /**
   * Resume CTA stays hidden until a PDF exists at public/resume.pdf.
   * Set to '/resume.pdf' once the file is added. Never point at a missing file.
   */
  resumeUrl: '/resume.pdf' as string | null,

  links: {
    github: 'https://github.com/abhay-yemekar',
    linkedin: 'https://www.linkedin.com/in/abhayyemekar/',
    email: `mailto:${EMAIL}`,
  },
} as const

/** The role as it breaks across the hero's two lines. */
const ROLE_LINES = ['Full-stack', 'AI Engineer'] as const

/**
 * Hero copy (v5, docs/V5-PLAN.md): the role is the heading, then the headline,
 * then where he works. `inside` is what the lens shows: the tools behind the
 * words, all of them in the case studies, and how CandidLens checks a score.
 * `evidence` is the headline clause that carries the mark on the share card.
 */
export const hero = {
  role: ROLE_LINES.join(' '),
  roleLines: ROLE_LINES,
  headline: 'I build AI systems that show their work.',
  evidence: 'show their work',
  lede: 'Agents, RAG pipelines, and the backends that ship them.',
  now: `${profile.jobTitle} at ${profile.company} in ${profile.city}. Before that, Tata Elxsi, including work for Mahindra & Mahindra.`,
  primaryCta: { label: 'View projects', href: '#work' },
  secondaryCta: { label: 'Email me', href: `mailto:${EMAIL}` },
  inside: {
    chips: [
      { text: 'React, Next.js' },
      { text: 'FastAPI' },
      { text: 'Postgres, pgvector' },
      { text: 'Docker, CI' },
      { text: 'Model proposes', kind: 'llm' },
      { text: 'Code checks' },
      { text: 'Quote found' },
      { text: 'Then it counts' },
    ] as { text: string; kind?: 'llm' }[],
    note: 'Inside this page: plain HTML and CSS, a few kB of script, no framework in your browser and no tracking.',
  },
}

/**
 * The sentence under the hero. Measured numbers only, each linked to its
 * source. Read on 2026-12-22: update the figure, the link and the dates together.
 */
export const proof: { sentence: (string | { text: string; href: string })[]; source: string } = {
  sentence: [
    'Five projects you can try right now. CandidLens was downloaded ',
    { text: '375 times on npm', href: 'https://api.npmjs.org/downloads/point/2026-11-21:2026-12-20/candidlens' },
    ' in a month, and its scores matched the expected call ',
    { text: '29 times out of 30', href: '/work/candidlens/#evaluation' },
    '.',
  ],
  source:
    'npm’s own count, 21 November to 20 December 2026. Scores: one run on six synthetic resumes, 30 October 2026.',
}

/** The footer, on every page. */
export const footer = {
  heading: 'Open to AI engineering roles and interesting problems.',
  invite: 'The fastest way to reach me is email. I read everything and reply to anything specific.',
  /**
   * True only while the site has no analytics, forms, comments, embeds or
   * third-party fonts. Adding any of those means rewriting this and looking at
   * consent again (docs/V5-CHECKLIST.md).
   */
  privacy:
    'No cookies, no analytics, no forms. If you switch the theme, your browser remembers it. GitHub hosts this site and logs visitor IP addresses for security.',
  credits: 'Set in Anek Latin by Ek Type. The words and images are mine; the code is open source under the MIT License.',
  repo: 'https://github.com/abhayemekar/abhayemekar.github.io',
}

/** Home page metadata. Option B's keyword wording lives here (Gate 2). */
export const homeSeo = {
  title: 'Abhay Yemekar — AI engineer building agents, RAG and backends',
  description:
    // ≤ 160 characters, so search results show it whole. The title carries the keywords.
    'Full-stack AI engineer in Pune. Creator of CandidLens, open-source candidate ranking where every score cites the resume text behind it.',
} as const

/** JSON-LD Person. City-level address only: no street, no postal code, no telephone. */
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/media/about/portrait-740.webp`,
  jobTitle: profile.jobTitle,
  email: `mailto:${EMAIL}`,
  worksFor: { '@type': 'Organization', name: profile.company },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Shri Guru Gobind Singhji Institute of Engineering & Technology',
  },
  knowsAbout: [
    'Large language models',
    'Retrieval-augmented generation',
    'AI agents',
    'Backend engineering',
    'Python',
    'TypeScript',
  ],
  sameAs: [profile.links.github, profile.links.linkedin],
} as const
