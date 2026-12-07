import { site, stack, steps } from '../data/site.js'

export default function Work() {
  return (
    <section className="work" id="trabajo">
      <div className="wrap">
        <h2>Cómo trabajo</h2>
        <ol className="steps">
          {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
        <div className="about">
          <div>
            <h2>Sobre mí</h2>
            <p>Soy Marco Pastene Santander. Me certifiqué como Full Stack Software Developer en <a href={site.certificate} target="_blank" rel="noreferrer">4Geeks Academy</a> en 2025 y hoy trabajo como freelance, de la base de datos a la pantalla.</p>
            <p>Antes pasé por el mundo audiovisual, con videos musicales, videos institucionales y fotografía. De ahí viene que cuide tanto cómo se ve lo que entrego.</p>
          </div>
          <dl>
            {stack.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}
