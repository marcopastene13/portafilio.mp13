import Hero from './components/Hero.jsx'
import Project from './components/Project.jsx'
import Work from './components/Work.jsx'
import Contact from './components/Contact.jsx'
import { projects } from './data/projects.js'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        {projects.map((p, i) => <Project key={p.id} project={p} flip={i % 2 === 1} />)}
        <Work />
        <Contact />
      </main>
      <footer className="footer"><span>Marco Pastene Santander</span><span>Desarrollador Full Stack - Chile</span><a className="to-top" href="#inicio">Volver arriba <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6" /></svg></a></footer>
    </>
  )
}
