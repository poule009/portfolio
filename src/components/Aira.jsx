import { useEffect, useRef, useState } from 'react'
import { aira } from '../data/content.js'

// Enlève accents, majuscules et ponctuation pour comparer des mots simplement
const nettoyer = (t) => ' ' + t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '

// Mots trop courants : seuls, ils ne suffisent pas pour répondre
const FAIBLES = ['qui', 'ou', 'faire', 'voir', 'avant', 'base', 'parle', 'passe', 'debut', 'commence', 'code', 'message', 'app', 'forme', 'ia']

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

export default function Aira() {
  const [ouvert, setOuvert] = useState(false)
  const [fil, setFil] = useState([])
  const [saisie, setSaisie] = useState('')
  const filRef = useRef(null)

  // Le dernier message reste toujours visible
  useEffect(() => {
    const f = filRef.current
    if (f) f.scrollTop = f.scrollHeight
  }, [fil, ouvert])

  const repondre = (question, entree) => {
    const trouve = entree || chercher(question)
    setFil((f) => [
      ...f,
      { de: 'moi', t: question },
      trouve ? { de: 'aira', t: trouve.r, lien: trouve.lien, q: trouve.q } : { de: 'aira', t: aira.inconnu, lien: { texte: 'Écrire à Malick', href: '#/contact' } },
    ])
  }
  const envoyer = (e) => {
    e.preventDefault()
    if (!saisie.trim()) return
    repondre(saisie.trim())
    setSaisie('')
  }

  const posees = fil.filter((m) => m.de === 'aira' && m.q).map((m) => m.q)
  const suggestions = aira.savoir.filter((s) => !s.masque && !posees.includes(s.q)).slice(0, 5)

  return (
    <div className="aira">
      {ouvert && (
        <section className="aira__panneau" aria-label="Assistant Aira" data-lenis-prevent>
          <header className="aira__tete">
            <img src="images/aira/icone.webp" alt="" width="32" height="32" />
            <div><strong>Aira</strong><span>Posez-moi une question</span></div>
            <button type="button" onClick={() => setOuvert(false)} aria-label="Fermer">×</button>
          </header>
          <div className="aira__fil" aria-live="polite" data-lenis-prevent ref={filRef}>
            <p className="aira__msg aira__msg--aira">{aira.accueil}</p>
            {fil.map((m, i) => (
              <p key={i} className={`aira__msg aira__msg--${m.de}`}>
                {m.t}
                {m.lien && <a href={m.lien.href} onClick={() => setOuvert(false)}>{m.lien.texte} →</a>}
              </p>
            ))}
          </div>
          <div className="aira__choix">
            {suggestions.map((s) => (
              <button type="button" key={s.q} onClick={() => repondre(s.q, s)}>{s.q}</button>
            ))}
            {fil.length > 0 && <button type="button" className="aira__reset" onClick={() => setFil([])}>Recommencer</button>}
          </div>
          <form className="aira__saisie" onSubmit={envoyer}>
            <input type="text" value={saisie} onChange={(e) => setSaisie(e.target.value)} placeholder="Écrivez votre question…" aria-label="Votre question" />
            <button type="submit" aria-label="Envoyer" disabled={!saisie.trim()}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          </form>
        </section>
      )}
      <button type="button" className="aira__bouton" onClick={() => setOuvert((o) => !o)} aria-expanded={ouvert} aria-label={ouvert ? 'Fermer Aira' : 'Parler à Aira'}>
        <img src="images/aira/icone.webp" alt="" width="28" height="28" />
        <span>Aira</span>
      </button>
    </div>
  )
}
