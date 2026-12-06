import { SectionLabel } from './Logo.jsx'
import Reveal from './Reveal.jsx'
import SplitTitle from './SplitTitle.jsx'
import { WaveLine } from './Waves.jsx'
import { etapes } from '../data/content.js'

export default function Method() {
  return (
    <section className="section section--sep" id="methode">
      <WaveLine />
      <div className="section__head">
        <div>
          <Reveal><SectionLabel>Ma méthode</SectionLabel></Reveal>
          <SplitTitle className="title">Comprendre d’abord. Dessiner ensuite.</SplitTitle>
        </div>
      </div>
      <ol className="steps">
        {etapes.map((e, i) => (
          <Reveal as="li" key={e.titre} delay={i * 120} className="step">
            <span className="step__num">{i + 1}</span>
            <h3 className="step__title">{e.titre}</h3>
            <p className="muted">{e.texte}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
