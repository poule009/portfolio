import { useEffect, useState } from 'react'
import { useRoute } from '../router.js'

// Téléphone : un bouton « Me contacter » en bas, à portée du pouce,
// qui apparaît après le premier écran et disparaît près du pied de page.
export default function Pastille() {
  const route = useRoute()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const maj = () => {
      const bas = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 480
      setVisible(window.scrollY > window.innerHeight * 0.8 && !bas)
    }
    maj()
    window.addEventListener('scroll', maj, { passive: true })
    return () => window.removeEventListener('scroll', maj)
  }, [route.nom, route.id])
  if (route.nom === 'contact') return null
  return (
    <a className={`pastille${visible ? ' pastille--on' : ''}`} href="#/contact" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      Me contacter
    </a>
  )
}
