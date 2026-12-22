export type Section = {
  id: string
  /** Section heading. */
  label: string
}

/**
 * Home page sections (docs/V5-PLAN.md). The ids are the page's anchors, so
 * `work` keeps its id under the "Projects" label: /#work links from case pages
 * and search results still land on it. Contact is the footer.
 */
export const sections = {
  about: { id: 'about', label: 'About' },
  work: { id: 'work', label: 'Projects' },
  check: { id: 'check', label: 'Check me' },
  experience: { id: 'experience', label: 'Experience' },
  education: { id: 'education', label: 'Education' },
  skills: { id: 'skills', label: 'Skills' },
  contact: { id: 'contact', label: 'Contact' },
} as const satisfies Record<string, Section>

/** The top nav, in page order. */
export const navItems = [
  { id: sections.work.id, nav: 'Projects' },
  { id: sections.skills.id, nav: 'Skills' },
  { id: sections.experience.id, nav: 'Experience' },
]
