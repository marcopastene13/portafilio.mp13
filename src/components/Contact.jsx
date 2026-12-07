import { useState } from 'react'
import { site } from '../data/site.js'

const TYPES = ['Una aplicación web', 'Una app móvil', 'Un sitio web', 'Mejorar algo que ya tengo']

export default function Contact() {
  const [name, setName] = useState('')
  const [type, setType] = useState(TYPES[0])
  const [detail, setDetail] = useState('')

  const text = [
    `Hola Marco${name.trim() ? `, soy ${name.trim()}` : ''}. Necesito ${type[0].toLowerCase()}${type.slice(1)}.`,
    detail.trim(),
  ].filter(Boolean).join('\n\n')
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

  // Abre WhatsApp en otra pestaña; si el navegador la bloquea, usa la misma.
  function send(e) {
    e.preventDefault()
    const tab = window.open(href, '_blank')
    if (tab) tab.opener = null
    else window.location.href = href
  }

  return (
    <section className="contact" id="contacto">
      <div className="wrap contact-grid">
        <div>
          <h2>Cuéntame qué necesitas</h2>
          <p className="lead">Con un par de líneas basta para partir. El mensaje se abre en tu WhatsApp y lo envías tú.</p>
          <ul className="ways">
            <li><span>WhatsApp</span><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">{site.whatsappLabel}</a></li>
            <li><span>Correo</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><span>LinkedIn</span><a href={site.linkedin} target="_blank" rel="noreferrer">marcopastene</a></li>
            <li><span>GitHub</span><a href={site.github} target="_blank" rel="noreferrer">marcopastene13</a></li>
          </ul>
        </div>
        <form onSubmit={send}>
          <label htmlFor="c-name">Tu nombre</label>
          <input id="c-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="c-type">Qué necesitas</label>
          <select id="c-type" value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <label htmlFor="c-detail">Cómo lo resuelves hoy</label>
          <textarea id="c-detail" rows="4" placeholder="Ej.: llevamos los pedidos en una planilla y se nos pierden" value={detail} onChange={(e) => setDetail(e.target.value)} />
          <button className="btn btn-green" type="submit">Abrir en WhatsApp</button>
          <p className="form-hint">No se envía nada desde esta página: el mensaje queda listo en tu WhatsApp.</p>
        </form>
      </div>
    </section>
  )
}
