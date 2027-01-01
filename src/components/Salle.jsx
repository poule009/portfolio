import { useRef, useState } from 'react'
import { projets } from '../data/content.js'
import { WaveLine } from './Waves.jsx'
import Reveal from './Reveal.jsx'
import Reflet from './Reflet.jsx'
import Porte from './Porte.jsx'
import SalleMobile from './SalleMobile.jsx'
import { useMobile } from '../mobile.js'

// Page d'un projet : l'histoire racontée salle par salle (problème, démarche, solution, résultat)
const ETAPES = [
  { cle: 'probleme', titre: 'Ce qui bloquait' },
  { cle: 'demarche', titre: 'La démarche' },
  { cle: 'solution', titre: 'Ce qui coule' },
  { cle: 'formateurs', titre: 'Côté formateurs' },
  { cle: 'resultat', titre: 'Le résultat' },
]

function CartelPage({ p }) {
  return (
    <p className="cartel-page">
      <span className="cartel-page__titre">{p.titre}</span>
      <span className="plaque__meta">{p.categorie}, {p.annee}</span>
    </p>
  )
}

function Toile({ p, src, ratio }) {
  return (
    <span className="cadre__bois">
      <span className="cadre__toile" style={{ backgroundColor: p.couleur, '--ratio': ratio }}>
        {src && <img src={src} alt="" />}
      </span>
    </span>
  )
}


function Carrousel({ p, ecrans = p.ecransFormateurs || [], ratio = '16 / 10', legende = 'Écran du back-office', parPage = 2 }) {
  const piste = useRef(null);
  const [pos, setPos] = useState(0);
  const aller = (sens) => {
    const el = piste.current;
    if (!el) return;
    el.scrollBy({ left: sens * el.clientWidth, behavior: 'smooth' });
  };
  const suivre = () => {
    const el = piste.current;
    if (el) setPos(el.scrollLeft);
  };
  const fin = piste.current ? pos >= piste.current.scrollWidth - piste.current.clientWidth - 4 : false;
  return (
    <div className="carrousel">
      <button className="carrousel__fleche" onClick={() => aller(-1)} disabled={pos <= 0} aria-label="Écrans précédents">Précédent</button>
      <div className="carrousel__piste" ref={piste} onScroll={suivre} style={{ '--n': parPage }}>
        {ecrans.map((src, n) => (
          <figure key={src}>
            <Toile p={p} src={src} ratio={ratio} />
            <figcaption className="plaque__meta">{legende} {n + 1}</figcaption>
          </figure>
        ))}
      </div>
      <button className="carrousel__fleche" onClick={() => aller(1)} disabled={fin} aria-label="Écrans suivants">Suivant</button>
      {p.prototypeFormateurs && (
        <a className="btn btn--secondary carrousel__lien" href={p.prototypeFormateurs} target="_blank" rel="noopener noreferrer">
          Tester le back-office
        </a>
      )}
    </div>
  );
}


function CarrouselPlanches({ items }) {
  const piste = useRef(null)
  const [i, setI] = useState(0)
  const aller = (sens) => {
    const el = piste.current
    if (el) el.scrollBy({ left: sens * el.clientWidth, behavior: 'smooth' })
  }
  const suivre = () => {
    const el = piste.current
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth))
  }
  return (
    <div className="carrousel carrousel--planches">
      <button className="carrousel__fleche" onClick={() => aller(-1)} disabled={i <= 0} aria-label="Planche précédente">Précédent</button>
      <div className="carrousel__piste" ref={piste} onScroll={suivre} style={{ '--n': 1 }}>
        {items.map((pl) => (
          <figure key={pl.src}>
            <img className="id-planche" src={pl.src} alt={pl.alt} loading="lazy" />
            <figcaption className="plaque__meta">{pl.alt}</figcaption>
          </figure>
        ))}
      </div>
      <button className="carrousel__fleche" onClick={() => aller(1)} disabled={i >= items.length - 1} aria-label="Planche suivante">Suivant</button>
      <p className="carrousel__compteur plaque__meta">{i + 1} / {items.length}</p>
    </div>
  )
}

function SalleUI({ p, suivant, fiche, ecrans }) {
  return (
    <article className="salle-page salle-ui" style={{ '--c': p.couleur }}>
      <a className="salle-page__retour" href="#/projets">Tous les projets</a>
      <h1 className="title">{p.titre}</h1>
      <p className="salle-page__texte">{p.description}</p>
      {p.prototype && (
        <a className="btn btn--primary salle-page__proto" href={p.prototype} target="_blank" rel="noopener noreferrer">
          Tester le prototype
        </a>
      )}
      <dl className="fiche">
        {[['Rôle', fiche.role], ['Outils', fiche.outils], ['Livrables', fiche.livrables], ['Cadre', p.client]].map(([k, v]) =>
          v ? (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>) : null,
        )}
      </dl>

      <Reveal className="salle-page__vitrine salle-ui__vitrine">
        <Toile p={p} src={p.image} ratio="4 / 3" />
        <Reflet p={p} src={p.image} classe="reflet--salle" />
        <CartelPage p={p} />
      </Reveal>

      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <h2 className="etape__titre">L’idée</h2>
        <p className="ui-bloc__texte">{p.intention}</p>
      </Reveal>

      {ecrans.length > 1 && (
        <>
          <WaveLine />
          <Reveal as="section" className="ui-bloc">
            <h2 className="etape__titre">Les écrans</h2>
            <Carrousel p={p} ecrans={ecrans} ratio="402 / 874" legende="Écran" parPage={3} />
          </Reveal>
        </>
      )}

      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <h2 className="etape__titre">Le style</h2>
        <ul className="palette">
          {(p.palette || []).map((c) => (
            <li key={c.hex}>
              <span className="palette__pastille" style={{ background: c.hex }} />
              <span className="palette__nom">{c.nom}</span>
              <span className="plaque__meta">{c.hex}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <h2 className="etape__titre">Les détails qui comptent</h2>
        <ul className="ui-details">
          {(p.details || []).map((d) => (
            <li key={d.titre}>
              <h3>{d.titre}</h3>
              <p>{d.texte}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <WaveLine />
      <Porte key={suivant.id} p={suivant} />
    </article>
  )
}


function Bloc({ titre, children }) {
  return (
    <>
      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <h2 className="etape__titre">{titre}</h2>
        {children}
      </Reveal>
    </>
  )
}

function SalleIdentite({ p, suivant, fiche }) {
  return (
    <article className="salle-page salle-id" style={{ '--c': p.couleur }}>
      <a className="salle-page__retour" href="#/projets">Tous les projets</a>
      <h1 className="title">{p.titre}</h1>
      <p className="salle-page__texte">{p.description}</p>
      {p.site && (
        <a className="btn btn--primary salle-page__proto" href={p.site} target="_blank" rel="noopener noreferrer">Voir le site en ligne</a>
      )}
      <dl className="fiche">
        {[['Rôle', fiche.role], ['Outils', fiche.outils], ['Livrables', fiche.livrables], ['Cadre', p.client]].map(([k, v]) =>
          v ? (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>) : null,
        )}
      </dl>

      {p.affiches ? (
        <Reveal className="mur-affiches">
          {p.affiches.map((a) => (
            <figure key={a.src} style={{ '--r': a.ratio }}>
              <span className="cadre__bois">
                <span className="cadre__toile" style={{ '--ratio': a.ratio }}>
                  <img src={a.src} alt={a.titre} />
                </span>
              </span>
              <figcaption>{a.titre}</figcaption>
            </figure>
          ))}
        </Reveal>
      ) : (
      <Reveal className="id-hero">
        <span className="cadre__bois">
          <span className={`cadre__toile id-toile${p.hero.plein ? ' id-toile--plein' : ''}`} style={{ '--ratio': '16 / 9', background: p.hero.fond }}>
            <img src={p.hero.src} alt={p.hero.alt} />
          </span>
        </span>
        <Reflet p={p} src={p.hero.src} classe="reflet--salle" />
        <CartelPage p={p} />
      </Reveal>
      )}

      {p.blocs.map((b) => (
        <Bloc key={b.titre} titre={b.titre}>
          {b.concept && (
            <ul className="id-concept">
              {b.concept.map((c) => (<li key={c.titre}><h3>{c.titre}</h3><p>{c.texte}</p></li>))}
            </ul>
          )}
          {b.versions && (
            <ul className="id-versions">
              {b.versions.map((v) => (
                <li key={v.nom}>
                  <span className="id-versions__fond" style={{ background: v.fond }}>
                    <img src={v.image} alt={`Logo ${v.nom}`} />
                  </span>
                  <span className="id-versions__nom">{v.nom}{v.note && <em>{v.note}</em>}</span>
                  <span className="id-versions__usage">{v.usage}</span>
                </li>
              ))}
            </ul>
          )}
          {b.ecrans && <Carrousel p={p} ecrans={b.ecrans} ratio={b.ratio} legende={b.legende} parPage={3} />}
          {b.video && <video className="id-video" src={b.video.src} poster={b.video.affiche} aria-label={b.video.alt} controls muted playsInline preload="none" />}
          {b.planches && (b.planches.length > 1
            ? <CarrouselPlanches items={b.planches} />
            : <div className="id-planche-wrap"><img className="id-planche" src={b.planches[0].src} alt={b.planches[0].alt} loading="lazy" /></div>)}
          {b.regles && (
            <ul className="id-regles">
              {b.regles.map((r) => <li key={r}>{r}</li>)}
            </ul>
          )}
          {b.palette && (
            <ul className="id-palette">
              {b.palette.map((c) => (
                <li key={c.hex} style={{ background: c.hex, color: c.clair ? '#1c1220' : '#fbf3ef' }}>
                  <span className="id-palette__role">{c.role}</span>
                  <strong>{c.nom}</strong>
                  <span>{c.hex}</span>
                </li>
              ))}
            </ul>
          )}
          {b.typo && (
            <ul className="id-typo">
              {b.typo.map((t) => (
                <li key={t.nom}>
                  <span className="id-typo__spec" style={{ fontFamily: t.famille }}>{t.echantillon}</span>
                  <span className="id-typo__nom">{t.nom} <em>{t.role}</em></span>
                  <span className="plaque__meta">{t.graisses}</span>
                  <span className="id-typo__note">{t.note}</span>
                </li>
              ))}
            </ul>
          )}
          {b.bannieres && (
            <div className="id-bannieres">
              {b.bannieres.map((x) => <img key={x.src} src={x.src} alt={x.alt} loading="lazy" />)}
            </div>
          )}
          {b.interdits && (
            <>
              <p className="plaque__meta id-interdits-titre">À ne jamais faire</p>
              <ul className="id-interdits">
                {b.interdits.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </>
          )}
        </Bloc>
      ))}

      <WaveLine />
      <Porte key={suivant.id} p={suivant} />
    </article>
  )
}

export default function Salle({ id }) {
  const mobile = useMobile()
  const i = projets.findIndex((p) => p.id === id)
  const p = projets[i]
  if (!p) {
    return (
      <section className="salle-page">
        <h1 className="title">Cette salle n’existe pas.</h1>
        <a className="btn btn--secondary" href="#/projets">Retour aux projets</a>
      </section>
    )
  }
  const suivant = projets[(i + 1) % projets.length]
  if (mobile) return <SalleMobile key={p.id} p={p} suivant={suivant} />
  const histoire = p.histoire || {}
  const fiche = p.fiche || {}
  const ecrans = p.ecrans && p.ecrans.length ? p.ecrans : [p.image].filter(Boolean)
  if (p.type === 'identite') return <SalleIdentite p={p} suivant={suivant} fiche={fiche} />
  if (p.type === 'ui') return <SalleUI p={p} suivant={suivant} fiche={fiche} ecrans={ecrans} />
  return (
    <article className="salle-page" style={{ '--c': p.couleur }}>
      <a className="salle-page__retour" href="#/projets">Tous les projets</a>
      <h1 className="title">{p.titre}</h1>
      <p className="salle-page__texte">{p.description ? p.description : `${p.bloquait}. ${p.coule}.`}</p>

      {p.prototype && (
        <a className="btn btn--primary salle-page__proto" href={p.prototype} target="_blank" rel="noopener noreferrer">
          Tester le prototype
        </a>
      )}

      <dl className="fiche">
        {[['Rôle', fiche.role], ['Durée', fiche.duree], ['Outils', fiche.outils], ['Livrables', fiche.livrables], ['Cadre', p.client]].map(([k, v]) =>
          v ? (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ) : null,
        )}
      </dl>

      <Reveal className="salle-page__vitrine">
        <Toile p={p} src={p.image} ratio="4 / 3" />
        <Reflet p={p} src={p.image} classe="reflet--salle" />
        <CartelPage p={p} />
      </Reveal>

      {ETAPES.map((e, k) =>
        histoire[e.cle] ? (
          <div key={e.cle}>
            <WaveLine />
            <Reveal as="section" className={`etape ${k % 2 ? 'etape--inverse' : ''}`}>
              <div className="etape__texte">
                <h2 className="etape__titre">{e.titre}</h2>
                <p>{histoire[e.cle]}</p>
              </div>
              {e.cle === 'formateurs' && (
                <Carrousel p={p} />
              )}
              {e.cle === 'solution' && (
                <div className="etape__ecrans">
                  {ecrans.map((src, n) => (
                    <figure key={src}>
                      <Toile p={p} src={src} ratio={p.ecrans && p.ecrans.length ? '402 / 874' : '4 / 3'} />
                      <figcaption className="plaque__meta">Écran {n + 1}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        ) : null,
      )}

      <WaveLine />
      <Porte key={suivant.id} p={suivant} />
    </article>
  )
}
