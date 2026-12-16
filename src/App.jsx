import { useEffect, useRef, useState } from 'react'
import About from './components/About'
import Capabilities from './components/Capabilities'
import CaseStudyDialog from './components/CaseStudyDialog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import { projects } from './data/projects'
import { useActiveSection } from './hooks'

const NAV_SECTIONS = ['work', 'capabilities', 'about', 'contact']

export default function App() {
  const [selected, setSelected] = useState(null)
  const activeSection = useActiveSection(NAV_SECTIONS)
  const lastTrigger = useRef(null)
  const wasOpen = useRef(false)

  const openProject = (project) => {
    lastTrigger.current = document.activeElement
    setSelected(project)
  }

  const closeProject = () => setSelected(null)

  // Return focus to the card or button that opened the case study.
  useEffect(() => {
    if (wasOpen.current && !selected) {
      lastTrigger.current?.focus?.({ preventScroll: true })
    }
    wasOpen.current = Boolean(selected)
  }, [selected])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header activeSection={activeSection} projectCount={projects.length} />
      <main id="main" tabIndex={-1}>
        <Hero onOpen={openProject} />
        <Work onOpen={openProject} />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
      {selected && (
        <CaseStudyDialog
          project={selected}
          onClose={closeProject}
          onSelect={setSelected}
        />
      )}
    </>
  )
}
