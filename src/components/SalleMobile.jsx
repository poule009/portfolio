import { useEffect, useState } from 'react'
import Porte from './Porte.jsx'

// Téléphone : la fiche projet en images d'abord, avec le texte court et le détail à la demande

// Image en plein écran : toucher pour agrandir, glisser pour explorer
function Visionneuse({ img, fermer }) {
  const [grand, setGrand] = useState(false)
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    const touche = (e) => e.key === 'Escape' && fermer()
    window.addEventListener('keydown', touche)
    window.addEventListener('hashchange', fermer)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', touche)
      window.removeEventListener('hashchange', fermer)
    }
  }, [fermer])
  return (
    <div className="m-vue" role="dialog" aria-modal="true" aria-label={img.alt}>
      <div className={`m-vue__zone${grand ? ' is-grand' : ''}`} onClick={() => setGrand((g) => !g)}>
        <img src={img.src} alt={img.alt} />
      </div>
      <div className="m-vue__bas">
        <span>{grand ? 'Glissez pour explorer' : 'Touchez l’image pour agrandir'}</span>
        <button type="button" onClick={fermer}>Fermer</button>
      </div>
    </div>
  )
}

// Une ou plusieurs images à glisser ; chaque image s'ouvre en grand
function Galet({ images, voir, ecran }) {
  if (!images.length) return null
  return (
    <div className={`m-galet${ecran ? ' m-galet--ecrans' : ''}${images.length === 1 ? ' m-galet--seul' : ''}`}>
      {images.map((i) => (
        <button type="button" key={i.src} onClick={() => voir(i.mobile ? { ...i, src: i.mobile } : i)} aria-label={`Agrandir : ${i.alt}`}>
          <img src={i.mobile || i.src} alt={i.alt} loading="lazy" />
        </button>
      ))}
    </div>
  )
}

function Regles({ titre, liste }) {
  return (
    <details className="m-plus">
      <summary>{titre}</summary>
      <ul>{liste.map((r) => <li key={r}>{r}</li>)}</ul>
    </details>
  )
}

function Bloc({ b, voir }) {
  return (
    <section className="m-chapitre">
      <h2>{b.titre}</h2>
      {b.concept && b.concept.map((c) => (
        <div key={c.titre}><h3>{c.titre}</h3><p>{c.texte}</p></div>
      ))}
      {b.versions && (
        <ul className="m-versions">
          {b.versions.map((v) => (
            <li key={v.nom}>
              <button type="button" style={{ background: v.fond }} onClick={() => voir({ src: v.image, alt: `Logo ${v.nom}` })}>
                <img src={v.image} alt={`Logo ${v.nom}`} loading="lazy" />
              </button>
              <span>{v.nom}</span>
            </li>
          ))}
        </ul>
      )}
      {b.ecrans && <Galet images={b.ecrans.map((src, n) => ({ src, alt: `${b.legende} ${n + 1}` }))} voir={voir} ecran />}
      {b.video && <video className="m-video" src={b.video.src} poster={b.video.affiche} aria-label={b.video.alt} controls muted playsInline preload="none" />}
      {b.planches && <Galet images={b.planches} voir={voir} />}
      {b.palette && (
        <ul className="m-couleurs">
          {b.palette.map((c) => (
            <li key={c.hex}><i style={{ background: c.hex }} /><strong>{c.nom}</strong><span>{c.hex}</span></li>
          ))}
        </ul>
      )}
      {b.typo && b.typo.map((t) => (
        <div key={t.nom} className="m-typo">
          <span style={{ fontFamily: t.famille }}>{t.echantillon}</span>
          <p>{[t.nom, t.role.toLowerCase()].filter(Boolean).join(', ')}</p>
        </div>
      ))}
      {b.regles && <Regles titre="Voir les règles" liste={b.regles} />}
      {b.interdits && <Regles titre="À ne jamais faire" liste={b.interdits} />}
    </section>
  )
}

export default function SalleMobile({ p, suivant }) {
  const [vue, setVue] = useState(null)
  const [fermer] = useState(() => () => setVue(null))
  const fiche = p.fiche || {}
  const h = p.histoire || {}
  const enImages = (liste = [], nom) => liste.map((src, n) => ({ src, alt: `${nom} ${n + 1}` }))
  const ecrans = enImages(p.ecrans, 'Écran')
  const couverture = p.image

  return (
    <article className="m-salle">
      <a className="salle-page__retour m-retour" href="#/projets">Tous les projets</a>

      {p.affiches ? (
        <div className="mur-affiches">
          {p.affiches.map((a) => (
            <figure key={a.src} style={{ '--r': a.ratio }}>
              <button type="button" className="cadre__bois" onClick={() => setVue({ src: a.src, alt: a.titre })} aria-label={`Agrandir : ${a.titre}`}>
                <span className="cadre__toile" style={{ '--ratio': a.ratio }}>
                  <img src={a.src} alt="" />
                </span>
              </button>
              <figcaption>{a.titre}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
      <button type="button" className="m-couverture" style={{ background: p.couleur }} onClick={() => setVue({ src: couverture, alt: p.titre })} aria-label={`Agrandir : ${p.titre}`}>
        <img src={couverture} alt="" />
      </button>
      )}

      <header className="m-tete">
        <p className="m-genre">{[p.categorie, p.annee].filter(Boolean).join(', ')}</p>
        <h1>{p.titre}</h1>
        <p>{p.description || `${p.bloquait}. ${p.coule}.`}</p>
      </header>

      {p.prototype && (
        <a className="btn btn--primary m-large" href={p.prototype} target="_blank" rel="noopener noreferrer">Tester le prototype</a>
      )}

      {p.site && (
        <a className="btn btn--primary m-large" href={p.site} target="_blank" rel="noopener noreferrer">Voir le site en ligne</a>
      )}

      <dl className="m-bref">
        {fiche.role && <div><dt>Mon rôle</dt><dd>{fiche.role}</dd></div>}
        {fiche.outils && <div><dt>Outils</dt><dd>{fiche.outils}</dd></div>}
        <div><dt>Cadre</dt><dd>{p.client}</dd></div>
        <div><dt>Livrables</dt><dd>{fiche.livrables}</dd></div>
      </dl>

      {h.probleme && (
        <>
          <section className="m-chapitre"><h2>Ce qui bloquait</h2><p>{h.probleme}</p></section>
          <section className="m-chapitre"><h2>Ce qui coule</h2><p>{h.solution}</p><Galet images={ecrans} voir={setVue} ecran /></section>
          <section className="m-chapitre"><h2>La démarche</h2><p>{h.demarche}</p></section>
          {h.formateurs && (
            <section className="m-chapitre"><h2>Côté formateurs</h2><p>{h.formateurs}</p><Galet images={enImages(p.ecransFormateurs, 'Écran du back-office')} voir={setVue} /></section>
          )}
          {h.resultat && <section className="m-chapitre"><h2>Le résultat</h2><p>{h.resultat}</p></section>}
        </>
      )}

      {p.type === 'ui' && (
        <>
          <section className="m-chapitre"><h2>L’idée</h2><p>{p.intention}</p><Galet images={ecrans} voir={setVue} ecran /></section>
          <section className="m-chapitre">
            <h2>Le style</h2>
            <ul className="m-couleurs">
              {(p.palette || []).map((c) => (
                <li key={c.hex}><i style={{ background: c.hex }} /><strong>{c.nom}</strong><span>{c.hex}</span></li>
              ))}
            </ul>
          </section>
          <section className="m-chapitre">
            <h2>Les détails qui comptent</h2>
            {(p.details || []).map((d) => (
              <details className="m-plus" key={d.titre}><summary>{d.titre}</summary><p>{d.texte}</p></details>
            ))}
          </section>
        </>
      )}

      {(p.blocs || []).map((b) => <Bloc key={b.titre} b={b} voir={setVue} />)}

      <Porte key={suivant.id} p={suivant} />
      {vue && <Visionneuse img={vue} fermer={fermer} />}
    </article>
  )
}
