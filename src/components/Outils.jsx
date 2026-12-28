import Reveal from './Reveal.jsx'
import SplitTitle from './SplitTitle.jsx'
import { WaveLine } from './Waves.jsx'
import Icone from './Icone.jsx'
import { outils } from '../data/content.js'

export default function Outils() {
  return (
    <section className="section section--sep" id="outils">
      <WaveLine />
      <div className="section__head">
        <div>
          <SplitTitle className="title">Les bons outils pour chaque étape.</SplitTitle>
        </div>
      </div>
      <ul className="outils">
        {outils.map((o, i) => (
          <Reveal as="li" key={o.titre} delay={i * 90} className="outils__groupe">
            <span className="outils__icone"><Icone nom={o.icone} taille={26} /></span>
            <h3 className="outils__titre">{o.titre}</h3>
            <p className="muted">{o.texte}</p>
            <ul className="outils__liste">
              {o.liste.map((n) => <li key={n.nom}>{n.logo ? <img className="outils__logo" src={`images/outils/${n.logo}.svg`} alt="" width="16" height="16" /> : <Icone nom={n.icone} taille={16} />}{n.nom}</li>)}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
