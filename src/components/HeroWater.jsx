import { useEffect, useRef } from 'react'
import { useCalme } from '../motion.js'

// Mer d'encre du hero, dans l'esprit des estampes japonaises :
// des coups de pinceau (sumi-e) qui coulent au-dessus d'un motif d'écailles de vagues (seigaiha).
// Le trait s'épaissit et s'affine comme un pinceau, la souris attire l'encre,
// et tout descend et s'efface quand on scrolle.
const TRAITS = 5

// Hasard stable (toujours le même dessin, jamais de scintillement)
function hasard(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

// Forme d'une vague à l'abscisse x et au temps t (partagée avec la phrase du bas du hero)
export function ondulation(x, t, i = 0) {
  const amp = 26 + i * 3
  return (
    Math.sin(x * 0.0042 + t * 0.00055 + i * 0.7) * amp +
    Math.sin(x * 0.0095 - t * 0.0008 + i * 1.3) * (amp * 0.35)
  )
}

export default function HeroWater({ zoneRef }) {
  const canvasRef = useRef(null)
  const calme = useCalme()

  useEffect(() => {
    const canvas = canvasRef.current
    const zone = zoneRef.current
    if (!canvas || !zone) return
    const ctx = canvas.getContext('2d')

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let eau = '32, 33, 36'
    let motif = null // le motif d'écailles, dessiné une seule fois
    let rayon = 28
    const souris = { x: -999, y: -999, force: 0, cible: 0 }

    function lireCouleur() {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--eau-rgb').trim()
      if (v) eau = v
      construireMotif()
    }

    // Seigaiha : des demi-cercles concentriques qui se chevauchent, du haut vers le bas
    function construireMotif() {
      if (!w || !h) return
      rayon = w < 700 ? 24 : 38
      const R = rayon
      const largeur = w + R * 4
      const hauteur = Math.ceil(h * 0.62)
      const off = document.createElement('canvas')
      off.width = largeur * dpr
      off.height = hauteur * dpr
      const o = off.getContext('2d')
      o.setTransform(dpr, 0, 0, dpr, 0, 0)

      const pas = R * 0.5
      const colonnes = Math.ceil(largeur / (2 * R)) + 2
      const rangs = Math.ceil(hauteur / pas) + 3
      const anneaux = [1, 0.76, 0.52, 0.28]

      for (let r = 0; r < rangs; r++) {
        const cy = r * pas
        for (let c = -1; c < colonnes; c++) {
          const cx = c * 2 * R + (r % 2 ? R : 0)
          // Chaque écaille cache celles du dessus, comme dans l'estampe
          o.globalCompositeOperation = 'destination-out'
          o.beginPath()
          o.arc(cx, cy, R, 0, Math.PI * 2)
          o.fillStyle = '#000'
          o.fill()
          o.globalCompositeOperation = 'source-over'
          anneaux.forEach((k, j) => {
            o.beginPath()
            o.arc(cx, cy, R * k - 0.5, Math.PI, Math.PI * 2)
            o.strokeStyle = `rgba(${eau}, ${0.55 - j * 0.08})`
            o.lineWidth = j === 0 ? 1.3 : 1
            o.stroke()
          })
        }
      }

      // Le motif s'efface vers le haut, dans la brume
      o.globalCompositeOperation = 'destination-in'
      const g = o.createLinearGradient(0, 0, 0, hauteur)
      g.addColorStop(0, 'rgba(0,0,0,0)')
      g.addColorStop(0.25, 'rgba(0,0,0,0.6)')
      g.addColorStop(1, 'rgba(0,0,0,1)')
      o.fillStyle = g
      o.fillRect(0, 0, largeur, hauteur)

      motif = { img: off, l: largeur, h: hauteur }
    }

    function taille() {
      const r = zone.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      construireMotif()
      if (calme) dessiner(0)
    }

    // Un coup de pinceau : épaisseur qui gonfle au milieu, s'affine aux deux bouts
    function trait(i, t, base, alpha) {
      const debut = -0.04 + hasard(i * 3 + 1) * 0.14
      const fin = 0.9 + hasard(i * 3 + 2) * 0.14
      const xa = debut * w
      const xb = fin * w
      const epMax = 17 - i * 2.6
      const decal = i * 17
      const haut = []
      const bas = []

      for (let x = Math.max(xa, 0); x <= Math.min(xb, w + 10); x += 8) {
        const u = (x - xa) / (xb - xa)
        const enveloppe = Math.pow(Math.sin(Math.PI * Math.min(Math.max(u, 0), 1)), 0.55)
        const pression = 0.62 + 0.38 * Math.sin(x * 0.0065 + i * 2.1 + t * 0.00035)
        const ep = Math.max(epMax * enveloppe * pression, 0.3)
        let y = base + decal + ondulation(x, t, i)
        // La souris attire l'encre vers elle
        const dx = x - souris.x
        const tire = Math.exp(-(dx * dx) / (2 * 220 * 220))
        y += (souris.y - y) * tire * 0.07 * souris.force
        haut.push([x, y - ep / 2])
        bas.push([x, y + ep / 2])
      }
      if (haut.length < 2) return

      ctx.beginPath()
      haut.forEach(([x, y], k) => (k === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
      for (let k = bas.length - 1; k >= 0; k--) ctx.lineTo(bas[k][0], bas[k][1])
      ctx.closePath()
      ctx.fillStyle = `rgba(${eau}, ${(0.78 - i * 0.12) * alpha})`
      ctx.fill()

      // Pinceau sec : de fins filets qui se cassent à côté du trait
      ctx.save()
      ctx.setLineDash([70 + i * 10, 12, 26, 34])
      ctx.lineDashOffset = -i * 40
      ctx.lineWidth = 0.8
      ctx.strokeStyle = `rgba(${eau}, ${(0.3 - i * 0.04) * alpha})`
      for (const dec of [epMax * 0.75, epMax * 1.2]) {
        ctx.beginPath()
        bas.forEach(([x, y], k) => (k === 0 ? ctx.moveTo(x, y + dec) : ctx.lineTo(x, y + dec)))
        ctx.stroke()
      }
      ctx.restore()

      // Quelques gouttes d'encre qui sautent au-dessus de la première crête
      if (i === 0) {
        for (let k = 0; k < 7; k++) {
          const gx = xa + (xb - xa) * (0.1 + hasard(k + 40) * 0.8)
          const flot = Math.sin(t * 0.0009 + k * 1.7) * 3
          const gy = base + ondulation(gx, t, 0) - 14 - hasard(k + 70) * 26 + flot
          ctx.beginPath()
          ctx.arc(gx, gy, 0.9 + hasard(k + 90) * 1.7, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${eau}, ${0.45 * alpha})`
          ctx.fill()
        }
      }
    }

    function dessiner(t) {
      ctx.clearRect(0, 0, w, h)
      const defile = Math.min(Math.max(window.scrollY / Math.max(h, 1), 0), 1)
      souris.force += (souris.cible - souris.force) * 0.06
      const base = h * 0.74 + defile * h * 0.45
      const alpha = 1 - defile * 0.85

      // Les écailles de vagues glissent doucement vers la droite
      if (motif) {
        const dec = (t * 0.012) % (2 * rayon)
        ctx.globalAlpha = alpha
        ctx.drawImage(motif.img, -2 * rayon + dec, base + 26, motif.l, motif.h)
        ctx.globalAlpha = 1
      }

      // Un lavis très léger sous le premier trait
      const lavis = ctx.createLinearGradient(0, base - 30, 0, h)
      lavis.addColorStop(0, `rgba(${eau}, ${0.07 * alpha})`)
      lavis.addColorStop(1, `rgba(${eau}, 0)`)
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w + 10; x += 8) ctx.lineTo(x, base + ondulation(x, t, 0))
      ctx.lineTo(w + 10, h)
      ctx.closePath()
      ctx.fillStyle = lavis
      ctx.fill()

      // Les coups de pinceau, du fond vers le premier plan
      for (let i = TRAITS - 1; i >= 0; i--) trait(i, t, base, alpha)
    }

    function boucle(t) {
      if (visible) dessiner(t)
      raf = requestAnimationFrame(boucle)
    }

    function bouger(e) {
      const r = zone.getBoundingClientRect()
      souris.x = e.clientX - r.left
      souris.y = e.clientY - r.top
      souris.cible = 1
    }
    function partir() {
      souris.cible = 0
    }

    taille()
    lireCouleur()
    if (calme) dessiner(0)
    const obs = new MutationObserver(() => {
      lireCouleur()
      if (calme) dessiner(0)
    })
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(zone)
    window.addEventListener('resize', taille)

    if (!calme) {
      zone.addEventListener('mousemove', bouger, { passive: true })
      zone.addEventListener('mouseleave', partir)
      raf = requestAnimationFrame(boucle)
    }

    return () => {
      cancelAnimationFrame(raf)
      obs.disconnect()
      io.disconnect()
      window.removeEventListener('resize', taille)
      zone.removeEventListener('mousemove', bouger)
      zone.removeEventListener('mouseleave', partir)
    }
  }, [zoneRef, calme])

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
}
