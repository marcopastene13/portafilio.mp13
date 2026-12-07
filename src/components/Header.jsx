import { navegacion, persona } from '../data/site.js';

export default function Header() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <a className="marca" href="#inicio" aria-label={`${persona.nombreCorto}, ir al inicio`}>
          <span className="marca__sello" aria-hidden="true">MP</span>
          <span className="marca__nombre">{persona.nombreCorto}</span>
        </a>
        <nav aria-label="Secciones" className="cabecera__nav">
          <ul>
            {navegacion.filter((n) => n.id !== 'contacto').map((n) => (
              <li key={n.id}><a href={`#${n.id}`}>{n.texto}</a></li>
            ))}
          </ul>
        </nav>
        <a className="boton boton--chico" href="#contacto">Contacto</a>
      </div>
    </header>
  );
}
