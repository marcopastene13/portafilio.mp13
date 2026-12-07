import { useState } from 'react';
import { contacto, contactoSeccion } from '../data/site.js';
import Icon from './Icon.jsx';

const f = contactoSeccion.formulario;

export const mensajeWhatsApp = ({ nombre, necesidad, detalle }) =>
  [`Hola Marco, soy ${nombre.trim()}.`, `Te escribo por: ${necesidad}.`, detalle.trim()].filter(Boolean).join('\n\n');

export const urlWhatsApp = (texto) => `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`;

export default function Contact() {
  const [datos, setDatos] = useState({ nombre: '', necesidad: '', detalle: '' });
  const [errores, setErrores] = useState({});
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    const err = {};
    if (!datos.nombre.trim()) err.nombre = 'Escribe tu nombre.';
    if (!datos.necesidad) err.necesidad = 'Elige una opción.';
    setErrores(err);
    if (Object.keys(err).length) {
      document.getElementById(err.nombre ? 'f-nombre' : 'f-necesidad')?.focus();
      return;
    }
    const url = urlWhatsApp(mensajeWhatsApp(datos));
    const ventana = window.open(url, '_blank');
    if (ventana) ventana.opener = null;
    else window.location.href = url; // si el navegador bloquea la pestaña nueva
  };

  const canales = [
    { icono: 'whatsapp', etiqueta: 'WhatsApp', texto: contacto.whatsappVisible, url: `https://wa.me/${contacto.whatsapp}` },
    { icono: 'correo', etiqueta: 'Correo', texto: contacto.email, url: `mailto:${contacto.email}` },
    { icono: 'linkedin', etiqueta: 'LinkedIn', texto: contacto.linkedinVisible, url: contacto.linkedin },
    { icono: 'github', etiqueta: 'GitHub', texto: contacto.githubVisible, url: contacto.github },
  ];

  return (
    <section id="contacto" className="contacto" aria-labelledby="contacto-titulo">
      <div className="contenedor contacto__grilla">
        <div>
          <h2 id="contacto-titulo" className="titulo-seccion">{contactoSeccion.titulo}</h2>
          <p className="seccion-bajada">{contactoSeccion.bajada}</p>
          <h3 className="subtitulo">{contactoSeccion.canalesTitulo}</h3>
          <ul className="canales">
            {canales.map((c) => (
              <li key={c.etiqueta}>
                <a href={c.url} {...(c.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <Icon name={c.icono} size={22} />
                  <span><span className="canales__etiqueta">{c.etiqueta}</span> {c.texto}</span>
                  {c.url.startsWith('http') && <span className="sr"> (se abre en una pestaña nueva)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="formulario" onSubmit={enviar} noValidate>
          <div className="campo">
            <label htmlFor="f-nombre">{f.nombre}</label>
            <input id="f-nombre" name="nombre" autoComplete="name" value={datos.nombre} onChange={cambiar}
              aria-invalid={Boolean(errores.nombre)} aria-describedby={errores.nombre ? 'e-nombre' : undefined} required />
            {errores.nombre && <p id="e-nombre" className="campo__error">{errores.nombre}</p>}
          </div>
          <div className="campo">
            <label htmlFor="f-necesidad">{f.necesidad}</label>
            <select id="f-necesidad" name="necesidad" value={datos.necesidad} onChange={cambiar}
              aria-invalid={Boolean(errores.necesidad)} aria-describedby={errores.necesidad ? 'e-necesidad' : undefined} required>
              <option value="">Elige una opción</option>
              {f.opciones.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errores.necesidad && <p id="e-necesidad" className="campo__error">{errores.necesidad}</p>}
          </div>
          <div className="campo">
            <label htmlFor="f-detalle">{f.detalle}</label>
            <textarea id="f-detalle" name="detalle" rows="5" value={datos.detalle} onChange={cambiar} aria-describedby="a-detalle" />
            <p id="a-detalle" className="campo__ayuda">{f.detalleAyuda}</p>
          </div>
          <button type="submit" className="boton boton--ancho"><Icon name="whatsapp" /> {f.boton}</button>
          <p className="formulario__aviso">{f.aviso}</p>
        </form>
      </div>
    </section>
  );
}
