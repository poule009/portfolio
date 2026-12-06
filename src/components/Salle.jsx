import { useRef, useState } from 'react'
import { projets } from '../data/content.js'
import { SectionLabel } from './Logo.jsx'
import { WaveLine } from './Waves.jsx'
import Reveal from './Reveal.jsx'

// Page d'un projet : l'histoire racontée salle par salle (problème, démarche, solution, résultat)
const ETAPES = [
  { cle: 'probleme', titre: 'Ce qui bloquait' },
  { cle: 'demarche', titre: 'La démarche' },
  { cle: 'solution', titre: 'Ce qui coule' },
  { cle: 'formateurs', titre: 'Côté formateurs' },
  { cle: 'resultat', titre: 'Le résultat' },
]

function CartelPage({ p }) {
  const n = projets.findIndex((x) => x.id === p.id) + 1
  return (
    <p className="cartel-page">
      <span className="plaque__num">{String(n).padStart(2, '0')}</span>
      <span className="cartel-page__titre">{p.titre}</span>
      <span className="plaque__meta">{p.categorie} · {p.annee}</span>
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


function Carrousel({ p, ecrans = p.ecransFormateurs || [], ratio = '16 / 10', legende = 'Back-office · écran', parPage = 2 }) {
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
      <button className="carrousel__fleche" onClick={() => aller(-1)} disabled={pos <= 0} aria-label="Écrans précédents"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
      <div className="carrousel__piste" ref={piste} onScroll={suivre} style={{ '--n': parPage }}>
        {ecrans.map((src, n) => (
          <figure key={src}>
            <Toile p={p} src={src} ratio={ratio} />
            <figcaption className="plaque__meta">{legende} {n + 1}</figcaption>
          </figure>
        ))}
      </div>
      <button className="carrousel__fleche" onClick={() => aller(1)} disabled={fin} aria-label="Écrans suivants"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      {p.prototypeFormateurs && (
        <a className="btn btn--secondary carrousel__lien" href={p.prototypeFormateurs} target="_blank" rel="noopener noreferrer">
          Tester le back-office ↗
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
      <button className="carrousel__fleche" onClick={() => aller(-1)} disabled={i <= 0} aria-label="Planche précédente"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
      <div className="carrousel__piste" ref={piste} onScroll={suivre} style={{ '--n': 1 }}>
        {items.map((pl) => (
          <figure key={pl.src}>
            <img className="id-planche" src={pl.src} alt={pl.alt} loading="lazy" />
            <figcaption className="plaque__meta">{pl.alt}</figcaption>
          </figure>
        ))}
      </div>
      <button className="carrousel__fleche" onClick={() => aller(1)} disabled={i >= items.length - 1} aria-label="Planche suivante"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      <p className="carrousel__compteur plaque__meta">{i + 1} / {items.length}</p>
    </div>
  )
}

function SalleUI({ p, suivant, fiche, ecrans }) {
  return (
    <article className="salle-page salle-ui" style={{ '--c': p.couleur }}>
      <a className="salle-page__retour" href="#/projets">← Tous les projets</a>
      <SectionLabel>{p.categorie} · {p.annee}</SectionLabel>
      <h1 className="title">{p.titre}</h1>
      <p className="salle-page__texte">{p.description}</p>
      {p.prototype && (
        <a className="btn btn--primary salle-page__proto" href={p.prototype} target="_blank" rel="noopener noreferrer">
          Tester le prototype ↗
        </a>
      )}
      <dl className="fiche">
        {[['Rôle', fiche.role], ['Outils', fiche.outils], ['Livrables', fiche.livrables], ['Cadre', p.client]].map(([k, v]) =>
          v ? (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>) : null,
        )}
      </dl>

      <Reveal className="salle-page__vitrine salle-ui__vitrine">
        <Toile p={p} src={p.image} ratio="4 / 3" />
        <CartelPage p={p} />
      </Reveal>

      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <p className="plaque__num">01 / 04</p>
        <h2 className="etape__titre">L’idée</h2>
        <p className="ui-bloc__texte">{p.intention}</p>
      </Reveal>

      {ecrans.length > 1 && (
        <>
          <WaveLine />
          <Reveal as="section" className="ui-bloc">
            <p className="plaque__num">02 / 04</p>
            <h2 className="etape__titre">Les écrans</h2>
            <Carrousel p={p} ecrans={ecrans} ratio="402 / 874" legende="Écran" parPage={3} />
          </Reveal>
        </>
      )}

      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <p className="plaque__num">03 / 04</p>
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
        <p className="plaque__num">04 / 04</p>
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
      <a className="suivant" href={`#/projets/${suivant.id}`}>
        <span className="plaque__meta">Salle suivante</span>
        <span className="suivant__titre">{suivant.titre} →</span>
      </a>
    </article>
  )
}


function Bloc({ n, total, titre, children }) {
  return (
    <>
      <WaveLine />
      <Reveal as="section" className="ui-bloc">
        <p className="plaque__num">{String(n).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
        <h2 className="etape__titre">{titre}</h2>
        {children}
      </Reveal>
    </>
  )
}

function SalleIdentite({ p, suivant, fiche }) {
  return (
    <article className="salle-page salle-id" style={{ '--c': p.couleur }}>
      <a className="salle-page__retour" href="#/projets">← Tous les projets</a>
      <SectionLabel>{p.categorie} · {p.annee}</SectionLabel>
      <h1 className="title">{p.titre}</h1>
      <p className="salle-page__texte">{p.description}</p>
      <dl className="fiche">
        {[['Rôle', fiche.role], ['Outils', fiche.outils], ['Livrables', fiche.livrables], ['Cadre', p.client]].map(([k, v]) =>
          v ? (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>) : null,
        )}
      </dl>

      <Reveal className="id-hero">
        <span className="cadre__bois">
          <span className="cadre__toile id-toile" style={{ '--ratio': '16 / 9', background: p.hero.fond }}>
            <img src={p.hero.src} alt={p.hero.alt} />
          </span>
        </span>
        <CartelPage p={p} />
      </Reveal>

      {p.blocs.map((b, k) => (
        <Bloc key={b.titre} n={k + 1} total={p.blocs.length} titre={b.titre}>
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
                {b.interdits.map((i) => <li key={i}>✕ {i}</li>)}
              </ul>
            </>
          )}
        </Bloc>
      ))}

      <WaveLine />
      <a className="suivant" href={`#/projets/${suivant.id}`}>
        <span className="plaque__meta">Salle suivante</span>
        <span className="suivant__titre">{suivant.titre} →</span>
      </a>
    </article>
  )
}

export default function Salle({ id }) {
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
  const histoire = p.histoire || {}
  const fiche = p.fiche || {}
  const ecrans = p.ecrans && p.ecrans.length ? p.ecrans : [p.image].filter(Boolean)
  if (p.type === 'identite') return <SalleIdentite p={p} suivant={suivant} fiche={fiche} />
  if (p.type === 'ui') return <SalleUI p={p} suivant={suivant} fiche={fiche} ecrans={ecrans} />
  return (
    <article className="salle-page" style={{ '--c': p.couleur }}>
      <a className="salle-page__retour" href="#/projets">← Tous les projets</a>
      <SectionLabel>{p.categorie} · {p.annee}</SectionLabel>
      <h1 className="title">{p.titre}</h1>
      <p className="salle-page__texte">{p.description ? p.description : `${p.bloquait}. ${p.coule}.`}</p>

      {p.prototype && (
        <a className="btn btn--primary salle-page__proto" href={p.prototype} target="_blank" rel="noopener noreferrer">
          Tester le prototype ↗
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
        <CartelPage p={p} />
      </Reveal>

      {ETAPES.map((e, k) =>
        histoire[e.cle] ? (
          <div key={e.cle}>
            <WaveLine />
            <Reveal as="section" className={`etape ${k % 2 ? 'etape--inverse' : ''}`}>
              <div className="etape__texte">
                <p className="plaque__num">{String(k + 1).padStart(2, '0')} / {String(ETAPES.length).padStart(2, '0')}</p>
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
      <a className="suivant" href={`#/projets/${suivant.id}`}>
        <span className="plaque__meta">Salle suivante</span>
        <span className="suivant__titre">{suivant.titre} →</span>
      </a>
    </article>
  )
}
