import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { definirCalme, useCalme } from '../motion.js'
import { useRoute } from '../router.js'

// Fine ligne d'eau en bas de l'en-tête (deux fois plus large, pour boucler sans saut)
function ligneEau() {
  let d = ''
  for (let x = 0; x <= 2880; x += 20) {
    d += (x === 0 ? 'M' : 'L') + x + ' ' + (5 + 2.2 * Math.sin((x / 480) * Math.PI * 2)).toFixed(1) + ' '
  }
  return d
}
const LIGNE_EAU = ligneEau()

const LIENS = [
  { id: 'projets', texte: 'Projets' },
  { id: 'parcours', texte: 'À propos' },
  { id: 'contact', texte: 'Contact' },
]

function PetiteVague() {
  return (
    <svg className="nav__wave" viewBox="0 0 44 8" aria-hidden="true">
      <path d="M0 4 Q5.5 0 11 4 T22 4 T33 4 T44 4" fill="none" stroke="var(--encre)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Header() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const [actif, setActif] = useState('')
  const calme = useCalme()
  const [menu, setMenu] = useState(false)
  const [cache, setCache] = useState(false)
  const route = useRoute()
  const surAccueil = route.nom === 'accueil'
  useEffect(() => { setMenu(false) }, [route.nom, route.id])

  // Téléphone : l'en-tête se range quand on descend et revient quand on remonte
  useEffect(() => {
    let dernier = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - dernier) < 8) return
      setCache(y > dernier && y > 120)
      dernier = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu ouvert : on bloque le défilement de la page derrière
  useEffect(() => {
    document.documentElement.classList.toggle('menu-ouvert', menu)
    return () => document.documentElement.classList.remove('menu-ouvert')
  }, [menu])

  // Repère la section affichée pour souligner le bon lien
  useEffect(() => {
    if (!surAccueil) {
      // Pages Projets : le lien « Projets » reste souligné, rien d'autre
      setActif(route.nom === 'apropos' ? 'parcours' : route.nom === 'contact' ? 'contact' : 'projets')
      return
    }
    setActif('')
    const obs = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) setActif(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    LIENS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    const hero = document.getElementById('accueil')
    const obsHero = new IntersectionObserver(([e]) => e.isIntersecting && setActif(''), { rootMargin: '-40% 0px -50% 0px' })
    if (hero) obsHero.observe(hero)
    return () => {
      obs.disconnect()
      obsHero.disconnect()
    }
  }, [surAccueil, route.nom])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
  }, [theme])

  const sombre = theme === 'dark'

  return (
    <header className={`header${cache && !menu ? ' header--cache' : ''}${menu ? ' header--menu' : ''}`}>
      <div className="header__wave" aria-hidden="true">
        <svg viewBox="0 0 2880 10" preserveAspectRatio="none">
          <path d={LIGNE_EAU} fill="none" style={{ stroke: 'rgba(var(--eau-rgb), 0.3)' }} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <Logo />
      <nav className="header__nav" aria-label="Navigation principale">
        {LIENS.map((l) => (
          <a
            key={l.id}
            href={l.id === 'projets' ? '#/projets' : l.id === 'parcours' ? '#/a-propos' : '#/contact'}
            className={actif === l.id ? 'is-active' : ''}
            aria-current={actif === l.id ? 'page' : undefined}
          >
            {l.texte}
            <PetiteVague />
          </a>
        ))}
      </nav>
      <div className="header__actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(sombre ? 'light' : 'dark')}
          aria-label={sombre ? 'Passer en mode clair' : 'Passer en mode sombre'}
          title={sombre ? 'Mode clair' : 'Mode sombre'}
        >
          {sombre ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          )}
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => definirCalme(!calme)}
          aria-pressed={calme}
          aria-label={calme ? 'Réactiver les animations' : 'Réduire les animations'}
          title={calme ? 'Réactiver les animations' : 'Réduire les animations'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 3-2 5-2" />
            {calme && <path d="M4 20L20 4" />}
          </svg>
        </button>
        <a className="btn btn--primary header__cta" href="#/contact">Me contacter</a>
        <button type="button" className="theme-toggle menu-toggle" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {menu && (
        <nav className="menu-mobile" aria-label="Menu">
          <a href="#/projets">Projets</a>
          <a href="#/a-propos">À propos</a>
          <a href="#/contact">Contact</a>
          <button type="button" onClick={() => definirCalme(!calme)}>{calme ? 'Réactiver les animations' : 'Réduire les animations'}</button>
        </nav>
      )}
    </header>
  )
}
