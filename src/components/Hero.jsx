import { Fragment, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { SectionLabel } from './Logo.jsx'
import HeroWater from './HeroWater.jsx'
import { useCalme } from '../motion.js'

const LIGNE_1 = 'Trouver ce qui bloque.'
const LIGNE_2 = 'Dessiner ce qui coule.'
const PREUVE = 'Certifié Google UX Design · Certification Simplon en janvier 2027'

// Découpe une phrase en lettres (les mots restent entiers pour ne jamais être coupés)
function Lettres({ texte }) {
  const mots = texte.split(' ')
  return mots.map((mot, i) => (
    <Fragment key={i}>
      <span className="mot" aria-hidden="true">
        {[...mot].map((c, j) => (
          <span className="l" key={j}><span className="li">{c}</span></span>
        ))}
      </span>
      {i < mots.length - 1 ? ' ' : ''}
    </Fragment>
  ))
}

export default function Hero() {
  const zoneRef = useRef(null)
  const titreRef = useRef(null)
  const calme = useCalme()
  // Intensité de la « bâche » : 0 = lettres calmes, 1 = ondulation possible
  const eau = useRef({ l1: 0, l2: 0 })
  const lancerRef = useRef(null)

  // Intro, une seule fois : « bloque » tremble, puis tout se libère
  useLayoutEffect(() => {
    eau.current.l1 = 0
    eau.current.l2 = 0
    if (calme) return
    const ctx = gsap.context(() => {
      const l1 = gsap.utils.toArray('.hero__line--1 .l')
      const l2 = gsap.utils.toArray('.hero__line--2 .l')
      gsap.set([l1, l2], { opacity: 0 })

      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo(l1, { y: 20 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.02, ease: 'power2.out' })
      tl.to(l1, {
        x: 'random(-3, 3)',
        y: 'random(-3, 3)',
        rotation: 'random(-2.5, 2.5)',
        duration: 0.07,
        repeat: 11,
        repeatRefresh: true,
        ease: 'none',
      })
      tl.addLabel('libre')
      tl.to(l1, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.45)' })
      tl.fromTo(
        l2,
        { y: 30, skewX: -8, opacity: 0 },
        { y: 0, skewX: 0, opacity: 1, duration: 0.7, stagger: 0.025, ease: 'power3.out' },
        '-=0.45',
      )
      // Une fois tout en place, la bâche peut bouger (quelques secondes seulement)
      tl.add(() => {
        gsap.to(eau.current, { l1: 1, l2: 1, duration: 0.8, ease: 'sine.inOut' })
        if (lancerRef.current) lancerRef.current()
      }, 'libre+=1.1')
    }, titreRef)
    return () => ctx.revert()
  }, [calme])

  // La bâche : des « personnes » tirent sur les bords, des vagues partent et chaque lettre
  // flotte à sa façon. Ça dure environ 5 secondes, puis tout se pose. Ça repart quand on
  // passe la souris sur le titre. Quand plus rien ne bouge, la boucle s'arrête.
  useLayoutEffect(() => {
    if (calme) return
    const zone = zoneRef.current
    const titre = titreRef.current
    const items = [...titre.querySelectorAll('.li')].map((el) => ({
      el,
      ligne: el.closest('.hero__line--1') ? 1 : 2,
      x: 0,
      y: 0,
      f: 0.6 + Math.random() * 0.9, // rythme propre
      p: Math.random() * Math.PI * 2, // décalage propre
    }))
    let ondes = []
    let prochaine = 0
    let fin = 0
    let dernierDepart = 0
    let raf = 0
    let pret = false

    function mesurer() {
      const z = zone.getBoundingClientRect()
      items.forEach((it) => {
        it.el.style.transform = ''
        const r = it.el.getBoundingClientRect()
        it.x = r.left - z.left + r.width / 2
        it.y = r.top - z.top + r.height / 2
      })
    }
    function hauteur(x, y, t) {
      let h = 0
      for (const o of ondes) {
        const age = (t - o.t0) / 1000
        const d = Math.hypot(x - o.x, (y - o.y) * 1.4)
        const u = (d - 300 * age) / 85
        h += o.a * (1 - 2 * u * u) * Math.exp(-u * u) * Math.exp(-age / 2.2)
      }
      return h
    }
    function demarrer() {
      if (!raf) raf = requestAnimationFrame(boucle)
    }
    function boucle(t) {
      raf = 0
      if (t < fin && t > prochaine) {
        const gauche = Math.random() < 0.5
        ondes.push({
          x: gauche ? -60 : zone.offsetWidth + 60,
          y: 120 + Math.random() * 360,
          a: 6 + Math.random() * 4,
          t0: t,
        })
        prochaine = t + 900 + Math.random() * 1100
      }
      ondes = ondes.filter((o) => t - o.t0 < 8000)
      const vie = Math.min(Math.max((fin - t) / 1500, 0), 1)
      if (window.scrollY < zone.offsetHeight) {
        for (const it of items) {
          const k = it.ligne === 1 ? eau.current.l1 : eau.current.l2
          const h = hauteur(it.x, it.y, t)
          const pente = (hauteur(it.x + 6, it.y, t) - hauteur(it.x - 6, it.y, t)) / 12
          const propre = Math.sin(t * 0.001 * it.f + it.p) * vie
          const dy = (h + propre * 1.3) * k
          const dx = pente * -5 * k
          const rot = (Math.atan(pente) * 55 + propre * 1.5) * k
          it.el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`
        }
      }
      if (t < fin || ondes.length > 0) {
        demarrer()
      } else {
        items.forEach((it) => (it.el.style.transform = ''))
      }
    }
    function lancer() {
      const t = performance.now()
      mesurer()
      pret = true
      dernierDepart = t
      fin = t + 5000
      prochaine = t
      demarrer()
    }
    // Passer la souris sur le titre relance la bâche (au plus une fois toutes les 6 secondes)
    function survol(e) {
      const t = performance.now()
      if (!pret || t - dernierDepart < 6000) return
      dernierDepart = t
      const z = zone.getBoundingClientRect()
      const cote = e.clientX - z.left < z.width / 2
      ondes.push({ x: cote ? -60 : zone.offsetWidth + 60, y: e.clientY - z.top, a: 9, t0: t })
      fin = t + 3500
      prochaine = t + 1200
      demarrer()
    }
    lancerRef.current = lancer
    titre.addEventListener('mouseenter', survol)
    window.addEventListener('resize', mesurer)
    return () => {
      cancelAnimationFrame(raf)
      lancerRef.current = null
      titre.removeEventListener('mouseenter', survol)
      window.removeEventListener('resize', mesurer)
      items.forEach((it) => (it.el.style.transform = ''))
    }
  }, [calme])

  return (
    <div className="hero-wrap">
    <div className="hero-cadre">
    <section className="hero" id="accueil" ref={zoneRef}>
      <HeroWater zoneRef={zoneRef} />
      <div className="hero__content">
        <div className="hero__texte">
        <div className="hero__in" style={{ '--d': '0ms' }}>
          <SectionLabel>Designer UI/UX · Dakar</SectionLabel>
        </div>
        <h1 className="hero__title" ref={titreRef} aria-label={`${LIGNE_1} ${LIGNE_2}`}>
          <span className="hero__line hero__line--1"><Lettres texte={LIGNE_1} /></span>
          <span className="hero__line hero__line--2"><Lettres texte={LIGNE_2} /></span>
        </h1>
        <p className="hero__text hero__in" style={{ '--d': '1700ms' }}>
          <span className="hero__text-long">Je suis El Hadji Malick Aidara Badiane. Quand j’ai vu de vrais utilisateurs bloquer sur les
          produits que je construisais, j’ai décidé de me former au design.</span>
          <span className="hero__text-court">Quand j’ai vu de vrais utilisateurs bloquer sur mes produits, j’ai décidé de me former au design.</span>
        </p>
        <div className="hero__actions hero__in" style={{ '--d': '1850ms' }}>
          <a className="btn btn--primary" href="#projets">Voir mes projets</a>
          <a className="btn btn--secondary" href="cv.pdf" download="CV-Malick-Badiane-Designer-UI-UX.pdf">Télécharger mon CV</a>
        </div>
        <p className="hero__proof hero__in" style={{ '--d': '2000ms' }}>
          {PREUVE}
        </p>
        </div>
        <figure className="hero__portrait hero__in" style={{ '--d': '900ms' }}>
          <span className="cadre__bois">
            <span className="cadre__toile" style={{ '--ratio': '4 / 5' }}>
              <img src="images/malick.jpg" alt="Portrait de Malick Badiane" />
            </span>
          </span>
        </figure>
      </div>
    </section>
    </div>
    <p className="hero-cartel">
      <span className="plaque__num">00</span>
      <span className="hero-cartel__titre">L’eau qui coule</span>
      <span className="plaque__meta">Portfolio de Malick Badiane · 2026</span>
    </p>
    </div>
  )
}
