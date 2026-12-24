import { useEffect, useState } from 'react'
import { contact, demande } from '../data/content.js'

export default function Contact() {
  const [choix, setChoix] = useState(null)
  const [copie, setCopie] = useState(false)
  const besoin = demande.besoins.find((b) => b.id === choix)

  // Le bouton retour du téléphone revient à la question, sans quitter la page
  useEffect(() => {
    const maj = () => setChoix(window.history.state?.besoin || null)
    window.addEventListener('popstate', maj)
    return () => window.removeEventListener('popstate', maj)
  }, [])

  // Chaque étape commence en haut : la question reste visible
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setCopie(false)
  }, [choix])

  const choisir = (id) => {
    window.history.pushState({ besoin: id }, '')
    setChoix(id)
  }

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopie(true)
    } catch (e) {
      /* copie impossible : l'adresse reste affichée */
    }
  }

  return (
    <article className="salle-page contact-page">
      <a className="salle-page__retour" href="#accueil">Accueil</a>

      <div className="demande">
        {!besoin ? (
          <section className="demande__etape">
            <h1 className="title">De quoi avez-vous besoin ?</h1>
            <p className="lead">Touchez une réponse. Vous n’avez rien à écrire.</p>
            <ul className="demande__choix">
              {demande.besoins.map((b) => (
                <li key={b.id}>
                  <button type="button" onClick={() => choisir(b.id)}>
                    <strong>{b.titre}</strong>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="demande__etape" aria-live="polite">
            <h1 className="title">Envoyez ce message.</h1>
            <p className="demande__recap">{besoin.message}</p>
            <div className="demande__envoi">
              <a className="btn btn--primary" href={`${contact.whatsapp}?text=${encodeURIComponent(besoin.message)}`} target="_blank" rel="noreferrer">Envoyer sur WhatsApp</a>
              <a className="btn btn--secondary" href={`mailto:${contact.email}?subject=${encodeURIComponent('Contact depuis ton portfolio')}&body=${encodeURIComponent(besoin.message)}`}>Envoyer par e-mail</a>
            </div>
            <p className="demande__adresse">
              {contact.email}
              <br />
              <button type="button" className="btn btn--link" onClick={copier}>{copie ? 'Adresse copiée' : 'Copier l’adresse'}</button>
            </p>
            {besoin.id === 'recruter' && (
              <div className="demande__plus">
                <a className="btn btn--secondary" href="cv.pdf" download="CV-Malick-Badiane-Designer-UI-UX.pdf">Télécharger le CV</a>
                <a className="btn btn--secondary" href={contact.liens[0].url} target="_blank" rel="noreferrer">Voir le LinkedIn</a>
              </div>
            )}
            <button type="button" className="demande__retour" onClick={() => window.history.back()}>Changer de besoin</button>
          </section>
        )}
      </div>
    </article>
  )
}
