import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Method from './components/Method.jsx'
import Outils from './components/Outils.jsx'
import Journey from './components/Journey.jsx'
import Footer from './components/Footer.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import Galerie from './components/Galerie.jsx'
import Salle from './components/Salle.jsx'
import Apropos from './components/Apropos.jsx'
import Contact from './components/Contact.jsx'
import Aira from './components/Aira.jsx'
import AccueilMobile from './components/AccueilMobile.jsx'
import { useMobile } from './mobile.js'
import Onglets from './components/Onglets.jsx'
import Haut from './components/Haut.jsx'
import Pastille from './components/Pastille.jsx'
import { useRoute } from './router.js'
import Visite from './components/Visite.jsx'

export default function App() {
  const route = useRoute()
  const mobile = useMobile()

  // Changement de page : on repart en haut ; retour à l'accueil : on rejoint l'ancre demandée
  useEffect(() => {
    if (route.nom !== 'accueil') {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    const el = id && document.getElementById(id)
    if (el) setTimeout(() => el.scrollIntoView(), 30)
    else window.scrollTo(0, 0)
  }, [route.nom, route.id])

  return (
    <>
      <SmoothScroll />
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="onde-eau" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.11" numOctaves="1" result="bruit">
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="bruit" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <Visite route={route} />
      <Header />
      {route.nom === 'accueil' && (
        <main className="parcours-visite">
          <Hero />
          {mobile ? <AccueilMobile /> : (
            <>
              <Projects />
              <Method />
              <Outils />
              <Journey />
            </>
          )}
        </main>
      )}
      {route.nom === 'projets' && <Galerie />}
      {route.nom === 'apropos' && <Apropos />}
      {route.nom === 'contact' && <Contact />}
      {route.nom === 'projet' && <Salle id={route.id} />}
      <Footer />
      <Pastille />
      <Aira />
      <Haut />
      <Onglets />
    </>
  )
}
