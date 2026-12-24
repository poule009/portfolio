// Le fil d'eau : un trait d'encre qui descend l'accueil, dans la marge, au rythme du défilement.
import { useEffect, useRef, useState } from 'react'
import { useCalme } from '../motion.js'

export default function Fil({ apresHero = false }) {
  const ref = useRef(null)
  const trait = useRef(null)
  const [taille, setTaille] = useState({ h: 0, l: 0 })
  const calme = useCalme()

  useEffect(() => {
    const main = ref.current.parentElement
    const mesurer = () => {
      // Sur l'accueil, le fil part des vagues ; sur un projet, il part du haut de la salle
      const debut = apresHero ? main.firstElementChild.offsetHeight - 40 : 40
      const fin = apresHero ? 0 : 120
      setTaille({ h: main.offsetHeight - debut - fin, l: window.innerWidth, top: debut })
    }
    const obs = new ResizeObserver(mesurer)
    obs.observe(main)
    return () => obs.disconnect()
  }, [])

  const etroit = taille.l < 700
  const x = etroit ? 9 : 40
  const a = etroit ? 4 : 16
  let d = ''
  for (let y = 0; y <= taille.h; y += 12) d += `${y ? 'L' : 'M'}${(x + a * Math.sin(y / 110)).toFixed(1)} ${y} `

  useEffect(() => {
    const p = trait.current
    if (!p || !d) return
    const long = p.getTotalLength()
    p.style.strokeDasharray = long
    const maj = () => {
      const haut = ref.current.getBoundingClientRect().top
      const part = calme ? 1 : Math.min(Math.max((window.innerHeight * 0.75 - haut) / (taille.h || 1), 0), 1)
      p.style.strokeDashoffset = long * (1 - part)
    }
    maj()
    window.addEventListener('scroll', maj, { passive: true })
    return () => window.removeEventListener('scroll', maj)
  }, [d, calme])

  return (
    <svg ref={ref} className="fil" style={{ top: taille.top }} width={x + a + 6} height={taille.h} aria-hidden="true">
      <path ref={trait} d={d} />
    </svg>
  )
}
