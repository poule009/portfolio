import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SplitTitle from './SplitTitle.jsx'
import { WaveLine } from './Waves.jsx'

// Ajouter ta photo dans public/images/malick.jpg : elle s'affichera toute seule.
export function PhotoCadre({ src = 'images/malick.jpg' }) {
  const [absente, setAbsente] = useState(false)
  return (
    <figure className="portrait">
      <span className="cadre__bois">
        <span className="cadre__toile" style={{ '--ratio': '4 / 5' }}>
          {absente ? (
            <span className="photo__placeholder" aria-label="Photo de Malick à venir">MB</span>
          ) : (
            <img src={src} alt="Portrait de Malick Badiane" onError={() => setAbsente(true)} />
          )}
        </span>
      </span>
      <figcaption className="cartel">
        <span className="cartel__titre">Malick Badiane</span>
        <span className="plaque__meta">Designer UI/UX à Dakar</span>
      </figcaption>
    </figure>
  )
}

// Cadre du certificat Google : une preuve plutôt qu'un deuxième portrait
function CertifCadre() {
  return (
    <figure className="portrait portrait--certif">
      <span className="cadre__bois">
        <span className="cadre__toile" style={{ '--ratio': '1430 / 1105' }}>
          <img src="images/certificat-google-ux.webp" alt="Certificat Google UX Design de Malick Badiane" loading="lazy" />
        </span>
      </span>
      <figcaption className="cartel">
        <span className="cartel__titre">Google UX Design</span>
        <span className="plaque__meta">Certificat Coursera, novembre 2026</span>
      </figcaption>
    </figure>
  )
}

const CHEMIN = ['Développeur web', 'Le déclic', 'Designer UI/UX']

export default function Journey() {
  return (
    <section className="section section--sep" id="parcours">
      <WaveLine />
      <div className="section__head">
        <div>
          <SplitTitle className="title">Du code au design, grâce aux utilisateurs.</SplitTitle>
        </div>
      </div>
      <div className="journey">
        <Reveal><CertifCadre /></Reveal>
        <Reveal className="teaser">
          <p className="lead">
            J’ai d’abord construit des applications. Puis j’ai vu de vraies personnes bloquer dessus,
            et j’ai compris que le problème n’était pas les fonctionnalités.
          </p>
          <ol className="chemin" aria-label="Mon parcours en trois étapes">
            {CHEMIN.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <a className="btn btn--secondary" href="#/a-propos">Découvrir mon parcours</a>
        </Reveal>
      </div>
    </section>
  )
}
