import { useEffect, useRef } from 'react'
import { useCalme } from '../motion.js'
import { REGLAGES } from './Waves.jsx'

// La vague du pied de page, reprise en haut du site : les mêmes cinq lignes.
// 1. À l'arrivée elles sont cassées (« ce qui bloque »), puis elles se mettent à couler.
// 2. Ensuite ce sont des cordes d'eau : la souris les pince et l'onde part le long du trait.
const PAS = 10 // distance entre deux points d'une ligne

const hasard = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

export default function HeroWater({ zoneRef }) {
  const canvasRef = useRef(null)
  const calme = useCalme()

  useEffect(() => {
    const canvas = canvasRef.current
    const zone = zoneRef.current
    if (!canvas || !zone) return
    const ctx = canvas.getContext('2d')
    const contenu = zone.querySelector('.hero__content')

    let w = 0
    let h = 0
    let n = 0
    let cordes = [] // pour chaque ligne : écart (u) et vitesse (v) de chaque point
    let eau = '32, 33, 36'
    let raf = 0
    let visible = true
    let avant = null // dernière position de la souris
    const debut = performance.now()

    const lireCouleur = () => {
      eau = getComputedStyle(document.documentElement).getPropertyValue('--eau-rgb').trim() || eau
    }

    // Même forme que dans le pied de page : deux ondulations par écran, qui glissent
    const repos = (r, x, t) => {
      const periode = w / 2
      const phase = (r.p / 720) * periode + (t / 16000) * w
      return (r.y - 30) * (h / 180) + r.a * Math.sin(((x + phase) / periode) * Math.PI * 2)
    }

    function mesurer() {
      const plancher = contenu ? contenu.offsetTop + contenu.offsetHeight + 8 : zone.clientHeight * 0.75
      w = zone.clientWidth
      h = Math.max(Math.min(zone.clientHeight - plancher + (w > 700 ? 20 : -8), 190), 90)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      n = Math.ceil(w / PAS) + 2
      cordes = REGLAGES.map(() => ({ u: new Float32Array(n), v: new Float32Array(n) }))
    }

    function vibrer() {
      for (const { u, v } of cordes) {
        for (let i = 1; i < n - 1; i++) v[i] = (v[i] + (u[i - 1] + u[i + 1] - 2 * u[i]) * 0.32 - u[i] * 0.006) * 0.975
        for (let i = 1; i < n - 1; i++) u[i] += v[i]
      }
    }

    function dessiner(t) {
      ctx.clearRect(0, 0, w, h)
      // Cassé : 1 pendant que « bloque » tremble, puis 0 quand la phrase se libère
      const age = calme ? 9999 : t - debut
      const q = Math.min(Math.max((age - 1100) / 1200, 0), 1)
      // Sur téléphone, les vagues arrivent déjà construites
      const casse = w <= 700 ? 0 : 1 - q * q * (3 - 2 * q)
      const temps = calme ? 0 : t
      ctx.lineJoin = 'round'
      REGLAGES.forEach((r, l) => {
        const u = cordes[l].u
        ctx.beginPath()
        for (let i = 0; i < n; i++) {
          const x = i * PAS
          const eclat = casse && (hasard(Math.floor(i / 3) * 7 + l * 31) - 0.5) * 34 * casse
          const y = repos(r, x, temps) + u[i] + eclat
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = `rgba(${eau}, ${Math.min(r.o * 0.75, 0.7)})`
        ctx.lineWidth = r.w + 0.3
        ctx.stroke()
      })
    }

    function boucle(t) {
      if (visible) {
        vibrer()
        dessiner(t)
      }
      raf = requestAnimationFrame(boucle)
    }

    // Pousse une ligne autour du point i, en douceur
    function pincer(l, i, force) {
      for (let k = -7; k <= 7; k++) {
        const j = i + k
        if (j > 0 && j < n - 1) cordes[l].v[j] += force * Math.exp(-(k * k) / 14)
      }
    }
    function position(e) {
      const b = canvas.getBoundingClientRect()
      return { x: e.clientX - b.left, y: e.clientY - b.top }
    }
    function bouger(e) {
      const p = position(e)
      if (avant) {
        const t = performance.now()
        REGLAGES.forEach((r, l) => {
          const y = repos(r, p.x, t)
          // La souris vient de traverser la ligne : on la pince dans son sens
          if ((avant.y - y) * (p.y - y) < 0) pincer(l, Math.round(p.x / PAS), Math.max(-7, Math.min((p.y - avant.y) * 0.22, 7)))
        })
      }
      avant = p
    }
    const partir = () => (avant = null)
    function toucher(e) {
      const p = position(e)
      if (p.y < 0) return
      REGLAGES.forEach((_, l) => pincer(l, Math.round(p.x / PAS), l % 2 ? -5 : 6))
    }

    lireCouleur()
    mesurer()
    const ro = new ResizeObserver(() => {
      mesurer()
      if (calme) dessiner(0)
    })
    ro.observe(zone)
    if (contenu) ro.observe(contenu)
    const theme = new MutationObserver(() => {
      lireCouleur()
      if (calme) dessiner(0)
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(zone)
    if (calme) dessiner(0)
    else {
      zone.addEventListener('pointermove', bouger, { passive: true })
      zone.addEventListener('pointerleave', partir)
      zone.addEventListener('pointercancel', partir)
      zone.addEventListener('click', toucher)
      raf = requestAnimationFrame(boucle)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      theme.disconnect()
      io.disconnect()
      zone.removeEventListener('pointermove', bouger)
      zone.removeEventListener('pointerleave', partir)
      zone.removeEventListener('pointercancel', partir)
      zone.removeEventListener('click', toucher)
    }
  }, [zoneRef, calme])

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
}
