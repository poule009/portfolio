// La porte vers la salle suivante : elle s'ouvre quand on arrive, et le guide invite à entrer.
import { useEffect, useRef, useState } from 'react'
import Reflet from './Reflet.jsx'

export default function Porte({ p }) {
  const ref = useRef(null)
  const [ouverte, setOuverte] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOuverte(true)
        obs.disconnect()
      }
    }, { threshold: 0.45 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [p.id])

  return (
    <a ref={ref} className={`porte${ouverte ? ' is-ouverte' : ''}`} href={`#/projets/${p.id}`}>
      <span className="porte__titre">Salle suivante : {p.titre}</span>
      <span className="porte__scene">
        <span className="porte__baie">
          <span className="cadre__bois">
            <span className="cadre__toile" style={{ backgroundColor: p.couleur, '--ratio': '4 / 3' }}>
              {p.image && <img src={p.image} alt="" />}
            </span>
          </span>
          <Reflet p={p} src={p.image} classe="reflet--porte" />
          <span className="porte__battant porte__battant--g" aria-hidden="true" />
          <span className="porte__battant porte__battant--d" aria-hidden="true" />
        </span>
        <span className="porte__guide">
          <span className="porte__bulle">Venez, c’est par ici.</span>
          <img src="images/logo/aira.svg" alt="" width="64" height="64" />
        </span>
      </span>
      <span className="btn btn--primary">Entrer dans la salle</span>
    </a>
  )
}
