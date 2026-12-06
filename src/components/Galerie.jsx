import { useRef, useState } from 'react'
import { projets } from '../data/content.js'
import { useCalme } from '../motion.js'
import { SectionLabel } from './Logo.jsx'

// ─────────────────────────────────────────────────────────────────────────────
// Le mur d'exposition : un accrochage de musée, vu de face. Un projet = un cadre
// avec son cartel. Au survol, le cadre est éclairé ; au clic, fondu vers la page
// du projet. Aucun effet 3D.
// ─────────────────────────────────────────────────────────────────────────────
const FORMATS = [
  { w: 440, ratio: '4 / 3' },
  { w: 380, ratio: '4 / 3' },
  { w: 360, ratio: '1 / 1' },
]

const FILTRES = [
  { id: 'tout', texte: 'Tout' },
  { id: 'ux', texte: 'UX/UI' },
  { id: 'identite', texte: 'Identités visuelles' },
]

function Silhouettes() {
  return (
    <>
      <span className="ph ph--a" style={{ background: 'rgba(255,255,255,0.2)' }} />
      <span className="ph ph--b" style={{ background: 'rgba(255,255,255,0.2)' }} />
    </>
  )
}

export default function Galerie() {
  const calme = useCalme()
  const [sortie, setSortie] = useState(false)
  const verrou = useRef(false)
  const [filtre, setFiltre] = useState('tout')
  const compte = (f) => (f === 'tout' ? projets.length : projets.filter((p) => p.famille === f).length)

  // Au clic : la galerie s'efface en douceur, puis la page du projet apparaît en fondu
  const entrer = (e, p) => {
    if (calme) return // lien normal, sans effet
    e.preventDefault()
    if (verrou.current) return
    verrou.current = true
    setSortie(true)
    setTimeout(() => { window.location.hash = `#/projets/${p.id}` }, 260)
  }

  return (
    <section className={`expo ${sortie ? 'is-sortie' : ''}`}>
      <div className="expo__tete">
        <SectionLabel>Projets</SectionLabel>
        <h1 className="title">Six salles, six histoires.</h1>
      </div>
      <div className="filtres" role="group" aria-label="Filtrer les projets">
        {FILTRES.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filtres__puce${filtre === f.id ? ' is-actif' : ''}`}
            aria-pressed={filtre === f.id}
            onClick={() => setFiltre(f.id)}
          >
            {f.texte} <span className="filtres__nb">{compte(f.id)}</span>
          </button>
        ))}
      </div>
      <ul className="expo__mur">
        {projets.map((p, i) => {
          if (filtre !== 'tout' && p.famille !== filtre) return null
          const f = FORMATS[i % FORMATS.length]
          return (
            <li key={p.id} className="piece" style={{ '--w': `${f.w}px`, '--ratio': f.ratio, '--i': i }}>
              <a href={`#/projets/${p.id}`} onClick={(e) => entrer(e, p)} aria-label={`Entrer dans la salle : ${p.titre}`}>
                <span className="cadre__bois">
                  <span className="cadre__toile" style={{ backgroundColor: p.couleur }}>
                    {p.image ? <img src={p.image} alt="" /> : <Silhouettes />}
                  </span>
                </span>
                <span className="cartel">
                  <span className="plaque__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cartel__titre">{p.titre}</span>
                  <span className="plaque__meta">{p.categorie} · {p.annee}</span>
                  <span className="cartel__texte">{p.description ? p.description : `${p.bloquait}. ${p.coule}.`}</span>
                  <span className="cartel__lien">Entrer dans la salle →</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <div className="expo__sol" aria-hidden="true" />
    </section>
  )
}
