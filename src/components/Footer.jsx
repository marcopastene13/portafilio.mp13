import { contacto, persona, pie } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <p><strong>{persona.nombre}</strong> · {pie.texto}</p>
        <p className="pie__enlaces">
          <a href={contacto.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={contacto.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${contacto.email}`}>Correo</a>
        </p>
        <p className="pie__ano">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
