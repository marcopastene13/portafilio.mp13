import { useRef, useState } from 'react'

function Shot({ shot }) {
  const src = `./img/${shot.src}.webp`
  const load = 'lazy'
  return shot.phone
    ? <div className="phone"><img src={src} alt={shot.alt} width="620" height="1272" loading={load} decoding="async" /></div>
    : <div className="screen"><img src={src} alt={shot.alt} width="1600" height="1000" loading={load} decoding="async" /></div>
}

// Pestañas accesibles: flechas, Inicio y Fin mueven el foco y cambian la captura.
function Viewer({ shots, name, id }) {
  const [active, setActive] = useState(0)
  const tabs = useRef([])

  function onKey(e) {
    const last = shots.length - 1
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const i = next > last ? 0 : next < 0 ? last : next
    setActive(i)
    tabs.current[i]?.focus()
  }

  return (
    <div className="viewer">
      <div
        className={`stage ${shots[active].phone ? 'is-phone' : ''}`}
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
      >
        <Shot shot={shots[active]} />
      </div>
      <div className="tabs" role="tablist" aria-label={`Pantallas de ${name}`} onKeyDown={onKey}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            ref={(el) => { tabs.current[i] = el }}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Project({ project: p, flip }) {
  return (
    <section
      id={p.id}
      className={`project ${flip ? 'flip' : ''}`}
      style={{ '--p-bg': p.bg, '--p-ink': p.ink, '--p-soft': p.soft }}
      aria-labelledby={`${p.id}-t`}
    >
      <div className="wrap project-grid">
        <div className="project-copy">
          <h2 id={`${p.id}-t`}>{p.name}</h2>
          <p className="kind">{p.kind}</p>
          <p className="lead">{p.lead}</p>
          <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="stack"><strong>Hecho con</strong> {p.stack}</p>
          {p.demo && <p className="demo">Capturas con datos ficticios.</p>}
          {p.url && <a className="btn btn-ink" href={p.url} target="_blank" rel="noreferrer">{p.urlLabel}</a>}
        </div>
        {p.trio
          ? <div className="trio">{p.shots.map((s) => <figure key={s.src}><Shot shot={s} /><figcaption>{s.label}</figcaption></figure>)}</div>
          : <Viewer shots={p.shots} name={p.name} id={p.id} />}
      </div>
    </section>
  )
}
