import { useRef, useState } from 'react'
import { projets, etapes } from '../data/content.js'

// Téléphone : une carte de projet, sans cadre, sans reflet, sans animation
export function Carte({ p }) {
  return (
    <a className="m-carte" href={`#/projets/${p.id}`}>
      <span className="m-carte__image" style={{ background: p.couleur }}>
        {p.image && <img src={p.image} alt="" loading="lazy" />}
      </span>
      <strong>{p.titre}</strong>
      <span>{p.categorie}</span>
    </a>
  )
}

const OUTILS = [
  ['Design', 'Figma, Illustrator, Photoshop'],
  ['Équipe', 'Miro, Trello, Google Workspace'],
  ['Code', 'HTML, CSS, JavaScript, PHP, Laravel'],
  ['En plus', 'Outils d’IA'],
]

export default function AccueilMobile() {
  const [ouvert, setOuvert] = useState(0)
  const certificat = useRef(null)
  return (
    <>
      <section className="m-bloc" id="projets">
        <h2>Mes projets</h2>
        {projets.slice(0, 3).map((p) => <Carte key={p.id} p={p} />)}
        <a className="btn btn--secondary m-large" href="#/projets">Voir les {projets.length} projets</a>
      </section>

      <section className="m-bloc" id="methode">
        <h2>Comment je travaille</h2>
        <div className="m-liste">
          {etapes.map((e, i) => (
            <div key={e.titre}>
              <h3>
                <button type="button" aria-expanded={ouvert === i} onClick={() => setOuvert(ouvert === i ? -1 : i)}>{e.titre}</button>
              </h3>
              {ouvert === i && <p>{e.texte}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="m-bloc" id="parcours">
        <h2>Qui je suis</h2>
        <p>J’ai d’abord construit des applications. J’ai vu de vraies personnes bloquer dessus, et je me suis formé au design.</p>
        <button type="button" className="m-preuve" aria-haspopup="dialog" onClick={() => certificat.current.showModal()}>
          <img src="images/certificat-google-ux.webp" alt="" loading="lazy" />
          <span><strong>Google UX Design</strong>Coursera, novembre 2026</span>
        </button>
        {/* Toucher à côté de l'image ferme la fenêtre */}
        <dialog ref={certificat} className="m-diplome" aria-label="Certificat Google UX Design" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
          <button type="button" className="m-diplome__fermer" aria-label="Fermer" onClick={() => certificat.current.close()}>×</button>
          <img src="images/certificat-google-ux.webp" alt="Certificat Google UX Design de Malick Badiane" loading="lazy" />
        </dialog>
        <a className="btn btn--secondary m-large" href="#/a-propos">Mon parcours</a>
      </section>

      <section className="m-bloc" id="outils">
        <h2>Mes outils</h2>
        <dl className="m-outils">
          {OUTILS.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>
    </>
  )
}
