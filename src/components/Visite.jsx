// Essai « musée sur l'eau » : entrer dans un tableau, revenir au mur, et le fil d'eau.
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { lireCalme } from '../motion.js'

const plein = () => ({ left: 0, top: 0, width: window.innerWidth, height: window.innerHeight })

function voile(rect, fond, src) {
  const v = document.createElement('div')
  v.className = 'voile'
  Object.assign(v.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px', background: fond })
  if (src) {
    const img = document.createElement('img')
    img.src = src
    img.alt = ''
    v.appendChild(img)
  }
  document.body.appendChild(v)
  return v
}

export default function Visite({ route }) {
  const retour = useRef(null) // projet que l'on quitte par « Tous les projets »
  const occupe = useRef(false)

  useEffect(() => {
    const clic = (e) => {
      if (e.defaultPrevented && !e.target.closest('.expo')) return
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || lireCalme()) return
      const a = e.target.closest('a')
      if (!a) return
      if (a.classList.contains('salle-page__retour')) {
        retour.current = window.location.hash.replace('#/projets/', '')
        return
      }
      const toile = a.querySelector('.cadre__toile')
      if (!toile || !a.getAttribute('href').startsWith('#/projets/')) return
      e.preventDefault()
      e.stopPropagation()
      if (occupe.current) return
      occupe.current = true
      const img = toile.querySelector('.preview__apres img') || toile.querySelector('img')
      const fond = toile.querySelector('.preview__frame')?.style.background || toile.style.backgroundColor || '#fff'
      const v = voile(toile.getBoundingClientRect(), fond, img?.getAttribute('src'))
      const fin = () => { v.remove(); occupe.current = false }
      gsap.to(v, {
        ...plein(), duration: 0.75, ease: 'power3.inOut',
        onComplete: () => {
          window.location.hash = a.getAttribute('href')
          gsap.to(v, { opacity: 0, duration: 0.5, delay: 0.15, ease: 'power1.inOut', onComplete: fin })
        },
      })
    }
    // En capture : on passe avant le lien lui-même
    document.addEventListener('click', clic, true)
    return () => document.removeEventListener('click', clic, true)
  }, [])

  // Retour au mur : le tableau reprend sa place
  useEffect(() => {
    const id = retour.current
    if (!id || route.nom !== 'projets') return
    retour.current = null
    const v = voile(plein(), 'var(--fond)')
    const t = setTimeout(() => {
      const toile = document.querySelector(`a[href="#/projets/${id}"] .cadre__toile`)
      if (!toile) return v.remove()
      toile.scrollIntoView({ block: 'center', behavior: 'instant' })
      v.style.background = toile.style.backgroundColor
      const img = document.createElement('img')
      img.src = toile.querySelector('img')?.getAttribute('src') || ''
      v.appendChild(img)
      gsap.from(v, { opacity: 0, duration: 0.2 })
      const r = toile.getBoundingClientRect()
      gsap.to(v, { left: r.left, top: r.top, width: r.width, height: r.height, duration: 0.75, delay: 0.15, ease: 'power3.inOut', onComplete: () => v.remove() })
    }, 60)
    return () => clearTimeout(t)
  }, [route.nom])

  return null
}
