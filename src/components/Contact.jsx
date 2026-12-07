import { useState } from 'react'
import { site } from '../data/site.js'
import Icon from './Icon.jsx'

const TYPES = ['Una aplicación web', 'Una app móvil', 'Un sitio web', 'Mejorar algo que ya tengo', 'Otra cosa']

const message = ({ name, type, detail }) =>
  [`Hola Marco, soy ${name.trim()}.`, `Te escribo por: ${type}.`, detail.trim()].filter(Boolean).join('\n\n')

const ways = [
  { icon: 'whatsapp', label: 'WhatsApp', text: site.whatsappLabel, url: `https://wa.me/${site.whatsapp}` },
  { icon: 'email', label: 'Correo', text: site.email, url: `mailto:${site.email}` },
  { icon: 'linkedin', label: 'LinkedIn', text: 'marcopastene', url: site.linkedin },
  { icon: 'github', label: 'GitHub', text: 'marcopastene13', url: site.github },
]

export default function Contact() {
  const [data, setData] = useState({ name: '', type: '', detail: '' })
  const [errors, setErrors] = useState({})
  const change = (e) => setData({ ...data, [e.target.name]: e.target.value })

  // Valida, arma el mensaje y abre WhatsApp. Si el navegador bloquea la pestaña nueva, usa la misma.
  function send(e) {
    e.preventDefault()
    const err = {}
    if (!data.name.trim()) err.name = 'Escribe tu nombre.'
    if (!data.type) err.type = 'Elige una opción.'
    setErrors(err)
    if (err.name || err.type) {
      document.getElementById(err.name ? 'c-name' : 'c-type')?.focus()
      return
    }
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message(data))}`
    const tab = window.open(url, '_blank')
    if (tab) tab.opener = null
    else window.location.href = url
  }

  return (
    <section className="contact" id="contacto" aria-labelledby="contacto-t">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contacto-t">Cuéntame qué necesitas</h2>
          <p className="lead">Escríbeme por donde te acomode. Si llenas el formulario, se abre WhatsApp con tu mensaje listo para enviar.</p>
          <h3 className="ways-title">Contacto directo</h3>
          <ul className="ways">
            {ways.map((w) => {
              const external = w.url.startsWith('http')
              return (
                <li key={w.label}>
                  <a href={w.url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <Icon name={w.icon} size={22} />
                    <span><span className="ways-label">{w.label}</span>{w.text}</span>
                    {external && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <form className="form" onSubmit={send} noValidate>
          <div className="field">
            <label htmlFor="c-name">Tu nombre</label>
            <input id="c-name" name="name" autoComplete="name" value={data.name} onChange={change} required
              aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'c-name-e' : undefined} />
            {errors.name && <p id="c-name-e" className="field-error">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="c-type">¿Qué necesitas?</label>
            <select id="c-type" name="type" value={data.type} onChange={change} required
              aria-invalid={Boolean(errors.type)} aria-describedby={errors.type ? 'c-type-e' : undefined}>
              <option value="">Elige una opción</option>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            {errors.type && <p id="c-type-e" className="field-error">{errors.type}</p>}
          </div>
          <div className="field">
            <label htmlFor="c-detail">Cuéntame un poco más</label>
            <textarea id="c-detail" name="detail" rows="5" value={data.detail} onChange={change} aria-describedby="c-detail-h" />
            <p id="c-detail-h" className="field-help">Opcional. Por ejemplo: a qué se dedica tu empresa y qué te gustaría resolver.</p>
          </div>
          <button className="btn btn-green" type="submit"><Icon name="whatsapp" /> Enviar por WhatsApp</button>
          <p className="form-hint">Se abre WhatsApp en una pestaña nueva. Nada se guarda en este sitio.</p>
        </form>
      </div>
    </section>
  )
}
