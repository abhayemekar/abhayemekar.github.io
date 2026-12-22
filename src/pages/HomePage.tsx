import { About } from '../components/About'
import { CheckMe } from '../components/CheckMe'
import { Education } from '../components/Education'
import { Experience } from '../components/Experience'
import { FeaturedProjects } from '../components/FeaturedProjects'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Nav } from '../components/Nav'
import { Proof } from '../components/Proof'
import { Skills } from '../components/Skills'
import { SkipLink } from '../components/SkipLink'

/** Who, one line of proof, then the work, then the record (docs/V5-PLAN.md). The footer is the contact. */
export function HomePage() {
  return (
    <>
      <SkipLink />
      <Nav page="home" />
      <main id="main">
        <Hero />
        <Proof />
        <About />
        <FeaturedProjects />
        <CheckMe />
        <Skills />
        <Experience />
        <Education />
      </main>
      <Footer page="home" />
    </>
  )
}
