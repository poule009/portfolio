import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { useCalme } from '../motion.js'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Scroll qui glisse au lieu de sauter. Désactivé si « réduire les animations ».
export default function SmoothScroll() {
  const calme = useCalme()
  useEffect(() => {
    if (calme) return

    // Sur téléphone, le défilement natif est plus fluide : on n'ajoute rien
    const tactile = window.matchMedia('(pointer: coarse)').matches
    const lenis = tactile ? null : new Lenis({ lerp: 0.14, wheelMultiplier: 1 })
    const tick = (time) => lenis && lenis.raf(time * 1000)
    window.__lenis = lenis
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    // Les liens du menu (#projets, #contact...) glissent aussi en douceur
    const onClick = (e) => {
      const lien = e.target.closest && e.target.closest('a[href^="#"]')
      if (!lien) return
      const id = lien.getAttribute('href')
      if (id.startsWith('#/')) return // pages du site : gérées par le routeur
      const cible = id.length > 1 ? document.querySelector(id) : document.body
      if (!cible) return
      e.preventDefault()
      // Position calculée à la main : plus fiable que de passer l'élément à Lenis
      const y = id === '#accueil' ? 0 : cible.getBoundingClientRect().top + window.scrollY - 80
      if (lenis) lenis.scrollTo(Math.max(0, y), { duration: 1 })
      else window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      if (lenis) {
        gsap.ticker.remove(tick)
        lenis.destroy()
        window.__lenis = null
      }
    }
  }, [calme])

  return null
}
