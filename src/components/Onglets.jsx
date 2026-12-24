import { Fragment, useEffect, useRef, useState } from 'react'
import { useRoute } from '../router.js'
import { useCalme } from '../motion.js'

// Téléphone : la navigation en bas, à portée du pouce
const ONGLETS = [
  { route: 'accueil', href: '#accueil', texte: 'Accueil', d: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z' },
  { route: 'projets', href: '#/projets', texte: 'Projets', d: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { route: 'apropos', href: '#/a-propos', texte: 'À propos', d: 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 20c1-4 4-5 8-5s7 1 8 5' },
  { route: 'contact', href: '#/contact', texte: 'Contact', d: 'M4 5h16v11H9l-5 4z' },
]

export default function Onglets() {
  const { nom } = useRoute()
  const calme = useCalme()
  const ici = nom === 'projet' ? 'projets' : nom
  // Aira occupe la case du milieu : la goutte saute par-dessus
  const rang = Math.max(0, ONGLETS.findIndex((o) => o.route === ici))
  const i = rang < 2 ? rang : rang + 1
  const [aira, setAira] = useState(false)
  useEffect(() => {
    const suivreAira = (e) => setAira(e.detail)
    window.addEventListener('aira:etat', suivreAira)
    return () => window.removeEventListener('aira:etat', suivreAira)
  }, [])
  const goutte = useRef(null)
  const avant = useRef(i)
  const [sens, setSens] = useState('droite')
  const [pos, setPos] = useState(i)
  const [cachee, setCachee] = useState(false)

  // La goutte s'étire : le bord de tête part d'abord, le bord de queue le rattrape
  useEffect(() => {
    if (i === avant.current) return
    setSens(i > avant.current ? 'droite' : 'gauche')
    setPos(i)
    avant.current = i
    setCachee(false)
    if (!calme && goutte.current && goutte.current.animate) {
      goutte.current.animate(
        [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.72)', offset: 0.35 }, { transform: 'scaleY(1.08)', offset: 0.75 }, { transform: 'scaleY(1)' }],
        { duration: 560, easing: 'ease-out' },
      )
    }
  }, [i, calme])

  // La barre se range quand on descend et revient dès qu'on remonte
  useEffect(() => {
    let dernier = window.scrollY
    const suivre = () => {
      const y = window.scrollY
      const fin = y + window.innerHeight > document.documentElement.scrollHeight - 80
      if (y < 120 || fin) { setCachee(false); dernier = y; return }
      if (Math.abs(y - dernier) < 8) return
      setCachee(y > dernier)
      dernier = y
    }
    window.addEventListener('scroll', suivre, { passive: true })
    return () => window.removeEventListener('scroll', suivre)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('barre-cachee', cachee)
    return () => document.documentElement.classList.remove('barre-cachee')
  }, [cachee])

  return (
    <nav className="onglets" aria-label="Navigation" onFocus={() => setCachee(false)}>
      <span ref={goutte} className={`onglets__goutte vers-${sens}`} style={{ '--i': pos }} aria-hidden="true" />
      {ONGLETS.map((o, n) => (
        <Fragment key={o.route}>
        {n === 2 && (
          <button type="button" className="onglets__aira" aria-expanded={aira} aria-label="Parler à Aira" onClick={() => window.dispatchEvent(new Event('aira:basculer'))}>
            <span><img src="images/logo/aira.svg" alt="" width="24" height="24" /></span>
            Aira
          </button>
        )}
        <a href={o.href} onClick={(e) => {
          // Toucher l'onglet déjà ouvert ramène en haut, comme dans les applications
          if (nom !== o.route) return
          e.preventDefault()
          e.stopPropagation()
          window.scrollTo({ top: 0, behavior: calme ? 'instant' : 'smooth' })
        }} className={ici === o.route ? 'is-ici' : ''} aria-current={ici === o.route ? 'page' : undefined}>
          <span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={o.d} /></svg>
          </span>
          {o.texte}
        </a>
        </Fragment>
      ))}
    </nav>
  )
}
