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
        <p className="note">Las capturas de TuRutaApp y OperacionFruta usan datos ficticios.</p>
        <Work />
        <Contact />
      </main>
      <footer className="footer"><span>Marco Pastene Santander</span><span>Desarrollador full stack, Chile</span><a href="#inicio">Volver arriba</a></footer>
    </>
  )
}
