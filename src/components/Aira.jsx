import { useEffect, useRef, useState } from 'react'
import { aira, projets } from '../data/content.js'

// La visite guidée : Aira accompagne le visiteur de salle en salle
const VISITE = [
  ...projets.slice(0, 3).map((p) => ({ href: `#/projets/${p.id}`, titre: p.titre, texte: p.description || `${p.bloquait}. ${p.coule}.` })),
  { href: '#/a-propos', titre: 'Qui est Malick', texte: 'Voici la personne derrière ces projets.' },
  { href: '#/contact', titre: 'La sortie', texte: 'La visite est finie. Vous pouvez écrire à Malick.' },
]

// Enlève accents, majuscules et ponctuation pour comparer des mots simplement
const nettoyer = (t) => ' ' + t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '

// Mots trop courants : seuls, ils ne suffisent pas pour répondre
const FAIBLES = ['qui', 'ou', 'faire', 'voir', 'avant', 'base', 'parle', 'passe', 'debut', 'commence', 'code', 'message', 'app', 'forme', 'ia']

// Un simple bonjour : Aira salue, sans appeler l’IA ni chercher de mot-clé
const SALUT = /^ (bonjour|bonsoir|salut|coucou|hello|hi|hey|bjr|slt|salam( al[ae]y?k[ou]+m)?)( aira)?( (comment )?(ca va|vas tu|allez vous))? $/
const BONJOUR = 'Bonjour ! Une question sur Malick ou sur le design ?'

function chercher(question) {
  const texte = nettoyer(question)
  let meilleur = null
  let score = 0
  aira.savoir.forEach((s) => {
    let n = 0
    s.mots.forEach((m) => {
      const mot = nettoyer(m).trim()
      // mots courts : mot entier ; mots longs : début de mot (« projets » trouve « projet »)
      if (mot.length <= 3 ? texte.includes(' ' + mot + ' ') : texte.includes(' ' + mot)) n += FAIBLES.includes(mot) ? 1 : 2
    })
    if (n > score) { score = n; meilleur = s }
  })
  return score >= 2 ? meilleur : null
}

// « Écrire à Malick » seulement quand c'est utile : prix, embauche, ou réponse inconnue
const BESOIN_CONTACT = /\b(prix|tarif|cout|combien|devis|budget|embauch|recrut|poste|emploi|mission|freelance|contact|ecrire|message)/
const lienContact = (question, reponse) =>
  BESOIN_CONTACT.test(nettoyer(`${question} ${reponse}`)) ? { texte: 'Écrire à Malick', href: '#/contact' } : undefined

// Les deux sujets proposés à l'ouverture (la visite guidée fait le troisième bouton)
const ACCUEIL = ['Montrez-moi un projet', 'Est-il disponible ?']

export default function Aira() {
  const [ouvert, setOuvert] = useState(false)
  const [fil, setFil] = useState([])
  const [saisie, setSaisie] = useState('')
  const [attente, setAttente] = useState(false)
  const filRef = useRef(null)
  const [etape, setEtape] = useState(null)
  const visiter = (i) => {
    setOuvert(false)
    setEtape(i)
    window.location.hash = VISITE[i].href
  }

  // Téléphone : Aira s'ouvre depuis le menu du bas
  useEffect(() => {
    const basculer = () => setOuvert((o) => !o)
    const fermer = () => setOuvert(false)
    window.addEventListener('aira:basculer', basculer)
    window.addEventListener('hashchange', fermer)
    return () => {
      window.removeEventListener('aira:basculer', basculer)
      window.removeEventListener('hashchange', fermer)
    }
  }, [])
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('aira:etat', { detail: ouvert }))
  }, [ouvert])

  // Le dernier message reste toujours visible
  useEffect(() => {
    const f = filRef.current
    if (f) f.scrollTop = f.scrollHeight
  }, [fil, attente, ouvert])

  const repondre = (question, entree) => {
    const trouve = entree || chercher(question)
    setFil((f) => [
      ...f,
      { de: 'moi', t: question },
      trouve ? { de: 'aira', t: trouve.r, lien: trouve.lien } : { de: 'aira', t: aira.inconnu, lien: { texte: 'Écrire à Malick', href: '#/contact' } },
    ])
  }
  // Question libre : l'IA répond ; si elle est absente ou en panne, les réponses écrites prennent le relais
  const demander = async (question) => {
    const avant = fil.map((m) => ({ role: m.de === 'moi' ? 'user' : 'assistant', content: m.t }))
    setFil((f) => [...f, { de: 'moi', t: question }])
    setAttente(true)
    const arret = new AbortController()
    const minuteur = setTimeout(() => arret.abort(), 12000)
    let message
    try {
      const r = await fetch(aira.relais, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...avant, { role: 'user', content: question }] }),
        signal: arret.signal,
      })
      const { texte } = await r.json()
      if (!r.ok || !texte) throw new Error('relais')
      message = { de: 'aira', t: texte, lien: lienContact(question, texte) }
    } catch {
      const trouve = chercher(question)
      message = trouve ? { de: 'aira', t: trouve.r, lien: trouve.lien } : { de: 'aira', t: aira.inconnu, lien: { texte: 'Écrire à Malick', href: '#/contact' } }
    }
    clearTimeout(minuteur)
    setFil((f) => [...f, message])
    setAttente(false)
  }
  const envoyer = (e) => {
    e.preventDefault()
    if (!saisie.trim() || attente) return
    if (SALUT.test(nettoyer(saisie))) setFil((f) => [...f, { de: 'moi', t: saisie.trim() }, { de: 'aira', t: BONJOUR }])
    else if (aira.relais) demander(saisie.trim())
    else repondre(saisie.trim())
    setSaisie('')
  }

  const suggestions = ACCUEIL.map((q) => aira.savoir.find((s) => s.q === q)).filter(Boolean)

  return (
    <div className="aira">
      {ouvert && (
        <section className="aira__panneau" aria-label="Assistant Aira" data-lenis-prevent>
          <header className="aira__tete">
            <img src="images/logo/aira.svg" alt="" width="32" height="32" />
            <div><strong>Aira</strong></div>
            {fil.length > 0 && <button type="button" className="aira__reset" disabled={attente} onClick={() => setFil([])}>Recommencer</button>}
            <button type="button" onClick={() => setOuvert(false)} aria-label="Fermer">×</button>
          </header>
          <div className="aira__fil" aria-live="polite" data-lenis-prevent ref={filRef}>
            <p className="aira__msg aira__msg--aira">{aira.accueil}</p>
            {fil.map((m, i) => (
              <p key={i} className={`aira__msg aira__msg--${m.de}`}>
                {m.t}
                {m.lien && <a href={m.lien.href} onClick={() => setOuvert(false)}>{m.lien.texte}</a>}
              </p>
            ))}
            {attente && <p className="aira__msg aira__msg--aira">Aira écrit…</p>}
          </div>
          {fil.length === 0 && (
            <div className="aira__choix">
              {suggestions.map((s) => (
                <button type="button" key={s.q} onClick={() => repondre(s.q, s)}>{s.q}</button>
              ))}
              <button type="button" className="aira__visite" onClick={() => visiter(0)}>Faire la visite guidée</button>
            </div>
          )}
          <form className="aira__saisie" onSubmit={envoyer}>
            <input type="text" value={saisie} onChange={(e) => setSaisie(e.target.value)} placeholder="Votre question…" aria-label="Votre question" maxLength={500} />
            <button type="submit" disabled={!saisie.trim() || attente}>Envoyer</button>
          </form>
          {aira.relais && <p className="aira__note">Réponses par IA, à vérifier. N’écrivez rien de privé.</p>}
        </section>
      )}
      {etape !== null && !ouvert && (
        <section className="guide" aria-label="Visite guidée" aria-live="polite">
          <strong>{VISITE[etape].titre}</strong>
          <p>{VISITE[etape].texte}</p>
          <div>
            <button type="button" className="guide__quitter" onClick={() => setEtape(null)}>Quitter la visite</button>
            {etape < VISITE.length - 1 && (
              <button type="button" className="btn btn--primary" onClick={() => visiter(etape + 1)}>Salle suivante</button>
            )}
          </div>
        </section>
      )}
      <button type="button" className="aira__bouton" onClick={() => setOuvert((o) => !o)} aria-expanded={ouvert} aria-label={ouvert ? 'Fermer Aira' : 'Parler à Aira'}>
        <img src="images/logo/aira.svg" alt="" width="28" height="28" />
        <span>Aira</span>
      </button>
    </div>
  )
}
