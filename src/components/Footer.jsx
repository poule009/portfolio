import Logo from './Logo.jsx'
import { WaveBand, WaveEdge } from './Waves.jsx'
import Reveal from './Reveal.jsx'
import { contact } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <WaveEdge />
      <div className="footer__waves">
        <WaveBand />
      </div>
      <div className="footer__in">
        <div className="footer__cta">
          <Reveal>
            <p className="footer__label">Contact</p>
            <h2 className="footer__title">
              Un écran qui bloque ?<br />Parlons-en.
            </h2>
          </Reveal>
          <Reveal delay={120} className="footer__cta-text">
            <p>Une interface à concevoir ou à simplifier ? Écrivez-moi, je réponds sous 24 h.</p>
            <div className="footer__buttons">
              <a className="btn btn--primary" href="#/contact">Me contacter</a>
              <a className="btn btn--light" href={contact.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <div className="footer__info">
          <div>
            <p className="footer__label">Navigation</p>
            <a href="#/projets">Projets</a>
            <a href="#/a-propos">À propos</a>
            <a href="#/contact">Contact</a>
          </div>
          <div>
            <p className="footer__label">Me joindre</p>
            <p className="footer__strong">{contact.telephone}</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <p className="footer__label">Dakar, Sénégal</p>
            <p className="footer__strong">Ouvert aux opportunités</p>
          </div>
        </div>

        <div className="footer__bar">
          <div className="footer__id">
            <Logo light />
            <span className="footer__muted">Designer UI/UX · El Hadji Malick Aidara Badiane</span>
          </div>
          <nav className="footer__links" aria-label="Réseaux">
            {contact.liens.map((l) => (
              <a key={l.nom} href={l.url} target="_blank" rel="noreferrer">{l.nom}</a>
            ))}
            <a href="#accueil">Retour en haut ↑</a>
          </nav>
        </div>
        <div className="footer__copy">
          <span>© 2026 Malick Badiane · Conçu à Dakar</span>
          <span>FR</span>
        </div>
      </div>
    </footer>
  )
}
