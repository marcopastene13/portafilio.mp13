import { sobreMi } from '../data/site.js';
import Icon from './Icon.jsx';

export default function About() {
  return (
    <section id="sobre-mi" className="sobre" aria-labelledby="sobre-titulo">
      <div className="contenedor sobre__grilla">
        <div className="sobre__texto">
          <h2 id="sobre-titulo" className="titulo-seccion">{sobreMi.titulo}</h2>
          {sobreMi.parrafos.map((t) => <p key={t}>{t}</p>)}
          <a className="enlace-flecha" href={sobreMi.certificado.url} target="_blank" rel="noopener noreferrer">
            {sobreMi.certificado.texto}<span className="sr"> (se abre en una pestaña nueva)</span> <Icon name="externo" size={18} />
          </a>
        </div>
        <div className="sobre__tec">
          <h3 className="subtitulo">{sobreMi.tecnologiasTitulo}</h3>
          <dl className="tec">
            {sobreMi.tecnologias.map((g) => (
              <div key={g.grupo} className="tec__grupo">
                <dt>{g.grupo}</dt>
                <dd><ul className="etiquetas">{g.items.map((t) => <li key={t}>{t}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
