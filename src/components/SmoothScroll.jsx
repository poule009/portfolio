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

    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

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
      lenis.scrollTo(Math.max(0, y), { duration: 1 })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [calme])

  return null
}
