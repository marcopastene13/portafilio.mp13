import { useRef, useState } from 'react';

// Pestañas accesibles (patrón ARIA tabs) que cambian la captura del navegador y del teléfono.
export default function Showcase({ proyecto }) {
  const { id, pantallas, nombre } = proyecto;
  const [activa, setActiva] = useState(0);
  const tabs = useRef([]);
  const soloMovil = pantallas.every((s) => !s.escritorio);
  const actual = pantallas[activa];

  const mover = (i) => {
    const n = (i + pantallas.length) % pantallas.length;
    setActiva(n);
    tabs.current[n]?.focus();
  };

  const alTeclado = (e) => {
    const teclas = { ArrowRight: activa + 1, ArrowLeft: activa - 1, Home: 0, End: pantallas.length - 1 };
    if (e.key in teclas) {
      e.preventDefault();
      mover(teclas[e.key]);
    }
  };

  const clases = ['vitrina', soloMovil ? 'vitrina--movil' : '', !soloMovil && !actual.escritorio ? 'vitrina--sin-escritorio' : '']
    .filter(Boolean).join(' ');

  return (
    <div className="pestanas">
      <div role="tablist" aria-label={`Pantallas de ${nombre}`} className="pestanas__lista" onKeyDown={alTeclado}>
        {pantallas.map((s, i) => (
          <button key={s.nombre} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel`}
            aria-selected={i === activa} tabIndex={i === activa ? 0 : -1} ref={(el) => { tabs.current[i] = el; }}
            className="pestana" onClick={() => setActiva(i)}>
            {s.nombre}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${activa}`} className={clases}>
        {!soloMovil && (
          <div className="navegador" aria-hidden={!actual.escritorio}>
            <div className="navegador__barra" aria-hidden="true">
              <span className="navegador__puntos"><i /><i /><i /></span>
              <span className="navegador__url">{nombre}</span>
            </div>
            {actual.escritorio ? (
              <img key={actual.escritorio} src={actual.escritorio} width="1280" height="800" loading="lazy" decoding="async"
                alt={`${actual.alt}, en escritorio`} />
            ) : (
              <div className="navegador__vacio" />
            )}
          </div>
        )}
        {actual.celular && (
          <div className="telefono">
            <div className="telefono__pantalla">
              <img key={actual.celular} src={actual.celular} width="390" height="800" loading="lazy" decoding="async"
                alt={`${actual.alt}, en celular`} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
