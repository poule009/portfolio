import { useEffect, useState } from 'react'
import { useRoute } from '../router.js'
import { useCalme } from '../motion.js'

// Bouton discret « revenir en haut », visible après le premier écran
export default function Haut() {
  const route = useRoute()
  const calme = useCalme()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const maj = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    maj()
    window.addEventListener('scroll', maj, { passive: true })
    return () => window.removeEventListener('scroll', maj)
  }, [route.nom, route.id])

  const monter = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1 })
    else window.scrollTo({ top: 0, behavior: calme ? 'instant' : 'smooth' })
    // Le clavier repart aussi du début de la page
    const debut = document.querySelector('.header a')
    if (debut) debut.focus({ preventScroll: true })
  }

  return (
    <button type="button" className={`haut${visible ? ' haut--on' : ''}`} onClick={monter} aria-label="Revenir en haut de la page" title="Revenir en haut">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6" /></svg>
    </button>
  )
}
