import { useState } from 'react'
import { SectionLabel } from './Logo.jsx'
import { contact, demande } from '../data/content.js'

const TOTAL = 5

export default function Contact() {
  const [etape, setEtape] = useState(1)
  const [besoin, setBesoin] = useState(null)
  const [etat, setEtat] = useState('')
  const [message, setMessage] = useState('')
  const [nom, setNom] = useState('')
  const [joindre, setJoindre] = useState('')

  const suite = besoin ? besoin.suite : 'projet'
  const qEtat = demande.etat[suite]
  const coordOk = nom.trim().length > 1 && joindre.trim().length > 4

  const texte = [
    `Bonjour Malick, je suis ${nom.trim()}.`,
    `Besoin : ${besoin ? besoin.titre : ''}.`,
    `${qEtat.question} ${etat}.`,
    message.trim() && `Détails : ${message.trim()}`,
    `Pour me répondre : ${joindre.trim()}`,
  ].filter(Boolean).join('\n')

  const lienWhatsApp = `${contact.whatsapp}?text=${encodeURIComponent(texte)}`
  const lienMail = `mailto:${contact.email}?subject=${encodeURIComponent('Demande de contact depuis ton portfolio')}&body=${encodeURIComponent(texte)}`

  const choisirBesoin = (b) => { setBesoin(b); setEtat(''); setEtape(2) }
  const choisirEtat = (c) => { setEtat(c); setEtape(3) }

  return (
    <article className="salle-page contact-page">
      <a className="salle-page__retour" href="#accueil">← Accueil</a>
      <SectionLabel>Contact</SectionLabel>

      <div className="demande">
        <div className="demande__haut">
          <span>Demande de contact</span>
          <span>{etape} / {TOTAL}</span>
        </div>
        <div className="demande__barre" aria-hidden="true"><span style={{ width: `${(etape / TOTAL) * 100}%` }} /></div>

        {etape === 1 && (
          <section className="demande__etape">
            <h1 className="title">Comment puis-je vous aider ?</h1>
            <p className="lead">Choisissez ce qui se rapproche le plus de votre besoin.</p>
            <ul className="demande__choix">
              {demande.besoins.map((b) => (
                <li key={b.id}>
                  <button type="button" onClick={() => choisirBesoin(b)}>
                    <strong>{b.titre}</strong>
                    <span>{b.detail}</span>
                    <i aria-hidden="true">→</i>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {etape === 2 && (
          <section className="demande__etape">
            <h1 className="title">{qEtat.question}</h1>
            <ul className="demande__choix demande__choix--simple">
              {qEtat.choix.map((c) => (
                <li key={c}>
                  <button type="button" onClick={() => choisirEtat(c)}>
                    <strong>{c}</strong>
                    <i aria-hidden="true">→</i>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {etape === 3 && (
          <section className="demande__etape">
            <h1 className="title">Dites-m’en un peu plus.</h1>
            <p className="lead">Deux ou trois phrases suffisent. Vous pouvez aussi passer cette étape.</p>
            <label className="champ">
              <span>Votre message (facultatif)</span>
              <textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ce qui bloque aujourd’hui, le délai souhaité, un lien utile…" />
            </label>
            <button type="button" className="btn btn--primary" onClick={() => setEtape(4)}>Continuer</button>
          </section>
        )}

        {etape === 4 && (
          <section className="demande__etape">
            <h1 className="title">Comment vous répondre ?</h1>
            <label className="champ">
              <span>Votre nom</span>
              <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" />
            </label>
            <label className="champ">
              <span>Votre WhatsApp ou votre e-mail</span>
              <input type="text" value={joindre} onChange={(e) => setJoindre(e.target.value)} autoComplete="email" />
            </label>
            <button type="button" className="btn btn--primary" disabled={!coordOk} onClick={() => setEtape(5)}>Voir le récapitulatif</button>
          </section>
        )}

        {etape === 5 && (
          <section className="demande__etape">
            <h1 className="title">Votre message est prêt.</h1>
            <p className="lead">Vérifiez-le, puis choisissez comment l’envoyer. Il s’ouvre déjà rédigé : il ne reste qu’à appuyer sur envoyer.</p>
            <pre className="demande__recap">{texte}</pre>
            <div className="demande__envoi">
              <a className="btn btn--primary" href={lienWhatsApp} target="_blank" rel="noreferrer">Envoyer sur WhatsApp</a>
              <a className="btn btn--secondary" href={lienMail}>Envoyer par e-mail</a>
            </div>
          </section>
        )}

        {etape > 1 && (
          <button type="button" className="demande__retour" onClick={() => setEtape(etape - 1)}>← Retour</button>
        )}

        <p className="demande__direct">
          Vous préférez parler directement ? <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a> · <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
    </article>
  )
}
