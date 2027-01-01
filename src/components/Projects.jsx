import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Reveal from './Reveal.jsx'
import SplitTitle from './SplitTitle.jsx'
import { projets } from '../data/content.js'
import { lireCalme } from '../motion.js'

// Découpe en vague : p = 0 (rien de révélé) → 1 (tout révélé). Le bord ondule.
function decoupe(p, phase) {
  const pts = []
  for (let y = 0; y <= 100; y += 5) {
    const x = p * 130 - 15 + 8 * Math.sin((y / 100) * Math.PI * 3 + phase)
    pts.push(`${x.toFixed(1)}% ${y}%`)
  }
  return `polygon(0% 0%, ${pts.join(', ')}, 0% 100%)`
}

// Deux écrans en attente d'image (silhouettes)
function Silhouettes({ couleur, gris }) {
  const fond = gris ? 'rgba(32,33,36,0.08)' : 'rgba(255,255,255,0.18)'
  return (
    <>
      <span className="ph ph--a" style={{ background: fond }} />
      <span className="ph ph--b" style={{ background: fond }} />
      <span className="ph__dot" style={{ background: gris ? 'transparent' : couleur }} />
    </>
  )
}

// Aperçu : l'écran « avant » (gris, bloqué) puis, au survol, l'écran « après »
// est révélé par une vague.
export function Apercu({ projet, actif }) {
  const apresRef = useRef(null)
  const etat = useRef({ p: 0, phase: 0 })

  useEffect(() => {
    const el = apresRef.current
    if (!el) return
    const calme = lireCalme()
    const maj = () => (el.style.clipPath = decoupe(etat.current.p, etat.current.phase))
    gsap.killTweensOf(etat.current)
    if (calme) {
      etat.current.p = actif ? 1 : 0
      maj()
      return
    }
    gsap.to(etat.current, {
      p: actif ? 1 : 0,
      phase: actif ? 4 : 0,
      duration: actif ? 1.1 : 0.7,
      ease: 'power2.inOut',
      onUpdate: maj,
    })
  }, [actif])

  const avant = projet.imageAvant || projet.image
  return (
    <div className="preview__frame" style={{ background: projet.couleur }}>
      <div className="preview__avant">
        {avant ? <img src={avant} alt="" className={projet.imageAvant ? '' : 'is-gris'} /> : <Silhouettes gris />}
      </div>
      <div className="preview__apres" ref={apresRef} style={{ background: projet.couleur, clipPath: decoupe(0, 0) }}>
        {projet.image ? <img src={projet.image} alt="" /> : <Silhouettes couleur="#fff" />}
      </div>
      {!projet.affiches && (<>
        <span className="preview__tag preview__tag--avant">Bloquait</span>
        <span className="preview__tag preview__tag--apres">Coule</span>
      </>)}
    </div>
  )
}

export default function Projects() {
  const [actif, setActif] = useState(null)

  return (
    <section className="section" id="projets">
      <div className="section__head">
        <div>
          <SplitTitle className="title">Des problèmes réels, des écrans qui coulent.</SplitTitle>
        </div>
        <Reveal delay={160}>
          <a className="btn btn--secondary" href="#/projets">Voir tous les projets</a>
        </Reveal>
      </div>

      <div className="accueil-mur" onMouseLeave={() => setActif(null)}>
        <ul>
          {projets.slice(0, 3).map((p, i) => (
            <li key={p.id}>
              <a
                href={`#/projets/${p.id}`}
                onMouseEnter={() => setActif(i)}
                onFocus={() => setActif(i)}
                onBlur={() => setActif(null)}
                aria-label={`Entrer dans la salle : ${p.titre}`}
              >
                <span className="cadre__bois">
                  <span className="cadre__toile" style={{ '--ratio': '4 / 3' }}>
                    <Apercu projet={p} actif={actif === i} />
                  </span>
                </span>
                <span className={`reflet${actif === i ? ' is-actif' : ''}`} style={{ background: p.couleur }} aria-hidden="true">
                  {p.image && <img src={p.image} alt="" />}
                </span>
                <span className="cartel">
                  <span className="cartel__titre">{p.titre}</span>
                  <span className="plaque__meta">{p.categorie}, {p.annee}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="accueil-mur__sol" aria-hidden="true" />
      </div>

    </section>
  )
}
