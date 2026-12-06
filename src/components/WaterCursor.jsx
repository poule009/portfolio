import { useEffect, useRef } from 'react'
import { useCalme } from '../motion.js'

// Goutte d'eau qui suit la souris ; une onde seulement au clic.
// Le vrai curseur reste visible. Rien ne s'affiche sur téléphone ni si
// la personne a demandé de réduire les animations.
export default function WaterCursor() {
  const dropRef = useRef(null)
  const layerRef = useRef(null)
  const calmeMode = useCalme()

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || calmeMode) return

    const drop = dropRef.current
    const layer = layerRef.current
    const cible = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let echelle = 1
    let echelleCible = 1
    let vu = false
    let distance = 0
    let dernier = null
    let raf = 0

    function onde(x, y, grande) {
      const el = document.createElement('span')
      el.className = grande ? 'ripple ripple--big' : 'ripple'
      el.style.left = x + 'px'
      el.style.top = y + 'px'
      el.addEventListener('animationend', () => el.remove())
      layer.appendChild(el)
    }

    function bouger(e) {
      cible.x = e.clientX
      cible.y = e.clientY
      if (!vu) {
        vu = true
        pos.x = cible.x
        pos.y = cible.y
        drop.style.opacity = '1'
      }
      if (dernier) distance += Math.hypot(e.clientX - dernier.x, e.clientY - dernier.y)
      dernier = { x: e.clientX, y: e.clientY }
    }

    function survol(e) {
      const t = e.target
      echelleCible = t && t.closest && t.closest('a, button, [role="button"]') ? 2.4 : 1
    }

    function clic(e) {
      onde(e.clientX, e.clientY, true)
    }

    function sortir() {
      drop.style.opacity = '0'
      vu = false
      dernier = null
    }

    function boucle() {
      const dx = cible.x - pos.x
      const dy = cible.y - pos.y
      pos.x += dx * 0.18
      pos.y += dy * 0.18
      echelle += (echelleCible - echelle) * 0.16
      const vitesse = Math.hypot(dx, dy)
      const etire = Math.min(vitesse / 70, 0.55)
      const angle = Math.atan2(dy, dx)
      drop.style.transform =
        `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0) rotate(${angle}rad) ` +
        `scale(${echelle * (1 + etire)}, ${echelle * (1 - etire * 0.45)})`
      raf = requestAnimationFrame(boucle)
    }

    window.addEventListener('mousemove', bouger, { passive: true })
    window.addEventListener('mouseover', survol, { passive: true })
    window.addEventListener('click', clic)
    document.documentElement.addEventListener('mouseleave', sortir)
    raf = requestAnimationFrame(boucle)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', bouger)
      window.removeEventListener('mouseover', survol)
      window.removeEventListener('click', clic)
      document.documentElement.removeEventListener('mouseleave', sortir)
    }
  }, [calmeMode])

  if (calmeMode) return null
  return (
    <>
      <div ref={layerRef} className="ripples" aria-hidden="true" />
      <div ref={dropRef} className="water-drop" aria-hidden="true" />
    </>
  )
}
