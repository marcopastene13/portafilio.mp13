import { persona, portada } from '../data/site.js';
import { proyectos } from '../data/projects.js';
import Icon from './Icon.jsx';

export default function Hero() {
  return (
    <section id="inicio" className="portada" aria-labelledby="portada-titulo">
      <div className="contenedor portada__grilla">
        <div className="portada__texto">
          <p className="etiqueta">{portada.etiqueta}</p>
          <h1 id="portada-titulo" className="portada__titulo">{portada.titulo}</h1>
          <p className="portada__bajada">{portada.bajada}</p>
          <div className="acciones">
            <a className="boton" href="#contacto">{portada.botonPrincipal} <Icon name="flecha" /></a>
            <a className="boton boton--borde" href="#proyectos">{portada.botonSecundario} <Icon name="abajo" /></a>
          </div>
        </div>
        <figure className="portada__foto">
          <img src={persona.foto} srcSet="/mifoto-400.webp 400w, /mifoto.webp 613w" sizes="(min-width: 960px) 420px, 80vw"
            width="613" height="621" alt={persona.fotoAlt} fetchPriority="high" />
          <span className="portada__baranda" aria-hidden="true" />
        </figure>
      </div>
      <nav className="contenedor accesos" aria-labelledby="accesos-titulo">
        <h2 id="accesos-titulo" className="accesos__titulo">{portada.accesosTitulo}</h2>
        <ol className="accesos__lista">
          {proyectos.map((p, i) => (
            <li key={p.id}>
              <a className={`acceso color-${p.color}`} href={`#${p.id}`}>
                <span className="acceso__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="acceso__nombre">{p.nombre}</span>
                <span className="acceso__tipo">{p.estado}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}
