import { proyectos } from '../data/projects.js';
import { proyectosIntro } from '../data/site.js';
import Showcase from './Showcase.jsx';
import Icon from './Icon.jsx';

function Project({ p, i }) {
  const titulo = `${p.id}-titulo`;
  return (
    <article id={p.id} className={`proyecto color-${p.color} ${i % 2 ? 'proyecto--invertido' : ''}`} aria-labelledby={titulo}>
      <div className="contenedor proyecto__grilla">
        <header className="proyecto__cabeza">
          <p className="proyecto__meta">
            <span className="proyecto__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span>{p.tipo}</span>
            <span className="proyecto__estado">{p.estado}</span>
          </p>
          <h3 id={titulo} className="proyecto__nombre">{p.nombre}</h3>
          <p className="proyecto__resumen">{p.resumen}</p>
        </header>

        <div className="proyecto__vitrina">
          <Showcase proyecto={p} />
          {p.nota && <p className="proyecto__nota">{p.nota}</p>}
        </div>

        <div className="proyecto__detalle">
          <h4 className="subtitulo">Qué hace</h4>
          <ul className="funciones">
            {p.funciones.map((f) => (
              <li key={f}><Icon name="check" size={18} /> <span>{f}</span></li>
            ))}
          </ul>
          <h4 className="subtitulo">Tecnologías</h4>
          <ul className="etiquetas" aria-label={`Tecnologías de ${p.nombre}`}>
            {p.tecnologias.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {p.enlace && (
            <a className="enlace-flecha" href={p.enlace.url} target="_blank" rel="noopener noreferrer">
              {p.enlace.texto}<span className="sr"> (se abre en una pestaña nueva)</span> <Icon name="externo" size={18} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className="proyectos" aria-labelledby="proyectos-titulo">
      <div className="contenedor seccion-cabeza">
        <h2 id="proyectos-titulo" className="titulo-seccion">{proyectosIntro.titulo}</h2>
        <p className="seccion-bajada">{proyectosIntro.bajada}</p>
      </div>
      {proyectos.map((p, i) => <Project key={p.id} p={p} i={i} />)}
    </section>
  );
}
