import { SectionLabel } from './Logo.jsx'
import Reveal from './Reveal.jsx'
import { WaveLine } from './Waves.jsx'
import { PhotoCadre } from './Journey.jsx'
import { histoireMalick, certifs } from '../data/content.js'

export default function Apropos() {
  const total = histoireMalick.length
  return (
    <article className="salle-page apropos">
      <a className="salle-page__retour" href="#accueil">← Accueil</a>
      <SectionLabel>À propos</SectionLabel>
      <h1 className="title">Du code au design, grâce aux utilisateurs.</h1>
      <div className="journey apropos__corps">
        <Reveal><PhotoCadre src="images/malick-2.jpg" /></Reveal>
        <div className="chapitres">
          {histoireMalick.map((c, i) => (
            <div key={c.titre}>
              {i > 0 && <WaveLine />}
              <Reveal as="section" className="chapitre">
                <p className="plaque__num">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
                <h2 className="chapitre__titre">{c.titre}</h2>
                {c.texte.map((t) => <p key={t} className="lead">{t}</p>)}
                {c.liens && (
                  <p className="chapitre__liens">
                    {c.liens.map((l) => <a key={l.href} className="btn btn--secondary" href={l.href}>{l.texte}</a>)}
                  </p>
                )}
              </Reveal>
            </div>
          ))}
          <WaveLine />
          <Reveal as="section" className="chapitre">
            <p className="plaque__num">Preuves</p>
            <h2 className="chapitre__titre">Mes certifications</h2>
            <ul className="certifs">
              {certifs.map((c) => (
                <li key={c.titre}>
                  <span className="cadre__bois">
                    <span className="cadre__toile" style={{ '--ratio': '1430 / 1105' }}>
                      {c.image
                        ? <img src={c.image} alt={`Certificat : ${c.titre}`} loading="lazy" />
                        : <span className="certifs__avenir">À venir</span>}
                    </span>
                  </span>
                  <span className="cartel">
                    <span className="cartel__titre">{c.titre}</span>
                    <span className="plaque__meta">{c.meta}</span>
                    {c.lien && <a className="certifs__lien" href={c.lien} target="_blank" rel="noopener noreferrer">Vérifier le certificat ↗</a>}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="chapitre chapitre--fin">
            <a className="btn btn--primary" href="#contact">Me contacter</a>
            <a className="btn btn--link" href="#/projets">Voir mes projets</a>
          </div>
        </div>
      </div>
    </article>
  )
}
