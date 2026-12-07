import { comoTrabajo } from '../data/site.js';

export default function Process() {
  return (
    <section id="como-trabajo" className="proceso" aria-labelledby="proceso-titulo">
      <div className="contenedor">
        <div className="seccion-cabeza">
          <h2 id="proceso-titulo" className="titulo-seccion">{comoTrabajo.titulo}</h2>
          <p className="seccion-bajada">{comoTrabajo.bajada}</p>
        </div>
        <ol className="linea">
          {comoTrabajo.pasos.map((p, i) => (
            <li key={p.titulo} className="linea__paso">
              <span className="linea__estacion" aria-hidden="true">{i + 1}</span>
              <h3 className="linea__titulo">{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
