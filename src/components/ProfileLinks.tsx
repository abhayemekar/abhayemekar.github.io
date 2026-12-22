import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './Icons'

/**
 * GitHub and LinkedIn as words, or as round icon buttons where the header has no
 * room for words (below 860px), then the resume as an outlined pill: the one
 * link here a recruiter is most likely to want. They sit in the
 * sticky header on every page. Every link opens in a new tab, so the visitor
 * keeps their place.
 */
export function ProfileLinks() {
  return (
    <ul className="m-0 flex list-none items-center p-0">
      <li>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" title="GitHub" className="u-icon-btn u-icon-btn--word">
          <GitHubIcon />
          <span>GitHub</span>
        </a>
      </li>
      <li>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" className="u-icon-btn u-icon-btn--word">
          <LinkedInIcon />
          <span>LinkedIn</span>
        </a>
      </li>
      {/* Only once public/resume.pdf exists and resumeUrl points at it. */}
      {profile.resumeUrl && (
        <li className="min-[360px]:ml-1 min-[860px]:ml-2">
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Resume (PDF)" className="u-pill-link">
            <span className="u-pill">Resume</span>
          </a>
        </li>
      )}
    </ul>
  )
}
