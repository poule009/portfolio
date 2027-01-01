import { useRef, useState } from 'react'
import { projets } from '../data/content.js'
import { useCalme } from '../motion.js'
import Reflet from './Reflet.jsx'
import { Apercu } from './Projects.jsx'
import { Carte } from './AccueilMobile.jsx'
import { useMobile } from '../mobile.js'

// ─────────────────────────────────────────────────────────────────────────────
// Le mur d'exposition : un accrochage de musée, vu de face. Un projet = un cadre
// avec son cartel. Gris au repos, la couleur arrive en vague au survol ; au clic, fondu vers la page
// du projet. Aucun effet 3D.
// ─────────────────────────────────────────────────────────────────────────────
const FORMATS = [
  { w: 440, ratio: '4 / 3' },
  { w: 380, ratio: '4 / 3' },
  { w: 360, ratio: '4 / 3' },
]

const FILTRES = [
  { id: 'tout', texte: 'Tout' },
  { id: 'ux', texte: 'UX/UI' },
  { id: 'identite', texte: 'Identités visuelles' },
  { id: 'print', texte: 'Affiches et print' },
]

export default function Galerie() {
  const calme = useCalme()
  const mobile = useMobile()
  const [sortie, setSortie] = useState(false)
  const verrou = useRef(false)
  const [filtre, setFiltre] = useState('tout')
  const [actif, setActif] = useState(null)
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
        <h1 className="title">Dix salles, dix histoires.</h1>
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
            {mobile && f.id === 'identite' ? 'Identités' : f.texte} <span className="filtres__nb">{compte(f.id)}</span>
          </button>
        ))}
      </div>
      {mobile ? (
        <div className="m-bloc m-bloc--mur">
          {projets.filter((p) => filtre === 'tout' || p.famille === filtre).map((p) => <Carte key={p.id} p={p} />)}
        </div>
      ) : (<>
      <ul className="expo__mur">
        {projets.map((p, i) => {
          if (filtre !== 'tout' && p.famille !== filtre) return null
          // Une affiche garde sa vraie forme sur le mur
          const a = p.affiches?.[0]
          const f = a ? { w: 300, ratio: a.ratio } : FORMATS[i % FORMATS.length]
          const vu = a ? { ...p, image: a.src } : p
          return (
            <li key={p.id} className="piece" style={{ '--w': `${f.w}px`, '--ratio': f.ratio, '--i': i }}>
              <a
                href={`#/projets/${p.id}`}
                onClick={(e) => entrer(e, p)}
                onMouseEnter={() => setActif(p.id)}
                onMouseLeave={() => setActif(null)}
                onFocus={() => setActif(p.id)}
                onBlur={() => setActif(null)}
                aria-label={`Entrer dans la salle : ${p.titre}`}>
                <span className="cadre__bois">
                  <span className="cadre__toile">
                    <Apercu projet={vu} actif={actif === p.id} />
                  </span>
                </span>
                <Reflet p={vu} src={vu.image} classe="reflet--mur" />
                <span className="cartel">
                  <span className="cartel__titre">{p.titre}</span>
                  <span className="plaque__meta">{[p.categorie, p.annee].filter(Boolean).join(', ')}</span>
                  <span className="cartel__texte">{p.description ? p.description : `${p.bloquait}. ${p.coule}.`}</span>
                  <span className="cartel__lien">Entrer dans la salle</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <div className="expo__sol" aria-hidden="true" />
      </>)}
    </section>
  )
}
