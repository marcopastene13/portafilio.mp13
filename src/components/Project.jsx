import { useState } from 'react'

function Shot({ shot }) {
  const src = `./img/${shot.src}.webp`
  return shot.phone
    ? <div className="phone"><img src={src} alt={shot.alt} width="620" height="1272" /></div>
    : <div className="screen"><img src={src} alt={shot.alt} width="1600" height="1000" /></div>
}

function Viewer({ shots, name }) {
  const [active, setActive] = useState(0)
  return (
    <div className="viewer">
      <div className={`stage ${shots[active].phone ? 'is-phone' : ''}`}><Shot shot={shots[active]} /></div>
      <div className="tabs" role="group" aria-label={`Pantallas de ${name}`}>
        {shots.map((s, i) => (
          <button key={s.src} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{s.label}</button>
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
          {p.url && <a className="btn btn-ink" href={p.url} target="_blank" rel="noreferrer">{p.urlLabel}</a>}
        </div>
        {p.trio
          ? <div className="trio">{p.shots.map((s) => <figure key={s.src}><Shot shot={s} /><figcaption>{s.label}</figcaption></figure>)}</div>
          : <Viewer shots={p.shots} name={p.name} />}
      </div>
    </section>
  )
}
