import { projects } from '../data/projects.js'

export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <nav className="nav" aria-label="Principal">
        <a className="brand" href="#inicio"><span className="brand-mark" aria-hidden="true">MP</span>Marco Pastene</a>
        <div className="nav-links">
          <a href="#proyectos">Proyectos</a>
          <a href="#trabajo">Cómo trabajo</a>
          <a className="nav-cta" href="#contacto">Contacto</a>
        </div>
      </nav>
      <div className="hero-body">
        <img className="hero-photo" src="./img/marco.jpg" width="613" height="621" alt="Marco Pastene con Santiago y la cordillera de fondo" fetchpriority="high" />
        <div className="hero-copy">
          <h1>Desarrollo aplicaciones web y móviles para el trabajo de todos los días.</h1>
          <p>Soy desarrollador full stack en Chile. Tomo procesos que viven en papel, planillas y mensajes, y los convierto en software que la gente usa.</p>
          <div className="actions">
            <a className="btn btn-red" href="#contacto">Cuéntame tu proyecto</a>
            <a className="btn btn-line" href="#proyectos">Ver proyectos</a>
          </div>
        </div>
      </div>
      <nav className="strip" id="proyectos" aria-label="Proyectos">
        {projects.map((p) => (
          <a key={p.id} href={`#${p.id}`} style={{ background: p.bg, color: p.ink }}>{p.name}</a>
        ))}
      </nav>
    </header>
  )
}
