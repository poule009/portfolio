import { useEffect, useState } from 'react'
import { useRoute } from '../router.js'

// Téléphone : un bouton « Me contacter » flottant, toujours à portée du pouce.
// Il ne s'efface que là où un bouton de contact est déjà sous les yeux.
export default function Pastille() {
  const route = useRoute()
  const [doublon, setDoublon] = useState(false)
  useEffect(() => {
    const cible = document.querySelector('.footer__buttons')
    if (!cible) return
    const obs = new IntersectionObserver(([e]) => setDoublon(e.isIntersecting))
    obs.observe(cible)
    return () => obs.disconnect()
  }, [route.nom, route.id])
  if (route.nom === 'contact') return null
  return (
    <a className={`pastille${doublon ? '' : ' pastille--on'}`} href="#/contact" tabIndex={doublon ? -1 : 0} aria-hidden={doublon}>
      Me contacter
    </a>
  )
}
