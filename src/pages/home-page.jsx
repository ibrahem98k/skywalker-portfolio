import Hero from '../sections/hero'
import About from '../sections/about'
import Projects from '../sections/projects'
import Skills from '../sections/skills'
import Contact from '../sections/contact'
import SectionDivider from '../components/section-divider'
import { useLoader } from '../context/loader-context'

export default function HomePage() {
  const { loadingComplete } = useLoader()

  return (
    <main>
      {loadingComplete && <Hero />}
      <SectionDivider number="01" label="About"    />
      <About />
      <SectionDivider number="02" label="Projects" />
      <Projects />
      <SectionDivider number="03" label="Skills"   />
      <Skills />
      <SectionDivider number="04" label="Contact"  />
      <Contact />
    </main>
  )
}
