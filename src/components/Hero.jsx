import { Fragment, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroWater from './HeroWater.jsx'
import { useCalme } from '../motion.js'
import { useMobile } from '../mobile.js'

const LIGNE_1 = 'Trouver ce qui bloque.'
const LIGNE_2 = 'Dessiner ce qui coule.'
const PREUVE = 'Certifié Google UX Design. Certification Simplon en janvier 2027.'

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
      {/* Téléphone : « Trouver » et « Dessiner » seuls sur leur ligne */}
      {i === 0 && <br className="hero__coupe" />}
    </Fragment>
  ))
}

export default function Hero() {
  const zoneRef = useRef(null)
  const titreRef = useRef(null)
  const calme = useCalme()
  const mobile = useMobile()

  // Intro, une seule fois : « bloque » tremble, puis tout se libère
  useLayoutEffect(() => {
    if (calme) return
    const ctx = gsap.context(() => {
      const l1 = gsap.utils.toArray('.hero__line--1 .l')
      const l2 = gsap.utils.toArray('.hero__line--2 .l')
      gsap.set(l2, { opacity: 0 })

      const tl = gsap.timeline({ delay: 0.5 })
      tl.to(l1, {
        x: 'random(-3, 3)',
        y: 'random(-3, 3)',
        rotation: 'random(-2.5, 2.5)',
        duration: 0.07,
        repeat: 7,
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
    }, titreRef)
    return () => ctx.revert()
  }, [calme])

  return (
    <div className="hero-wrap">
    <div className="hero-cadre">
    <section className="hero" id="accueil" ref={zoneRef}>
      {!mobile && <HeroWater zoneRef={zoneRef} />}
      <div className="hero__content">
        <div className="hero__texte">
        <p className="hero__qui">Designer UI/UX à Dakar</p>
        <h1 className="hero__title" ref={titreRef} aria-label={`${LIGNE_1} ${LIGNE_2}`}>
          <span className="hero__line hero__line--1"><Lettres texte={LIGNE_1} /></span>
          <span className="hero__line hero__line--2"><Lettres texte={LIGNE_2} /></span>
        </h1>
        <p className="hero__text hero__in" style={{ '--d': '250ms' }}>
          <span className="hero__text-long">Je suis El Hadji Malick Aidara Badiane. Quand j’ai vu de vrais utilisateurs bloquer sur les
          produits que je construisais, j’ai décidé de me former au design.</span>
          <span className="hero__text-court">Quand j’ai vu de vrais utilisateurs bloquer sur mes produits, j’ai décidé de me former au design.</span>
        </p>
        <div className="hero__actions hero__in" style={{ '--d': '350ms' }}>
          <a className="btn btn--primary" href="#projets">Voir mes projets</a>
          <a className="btn btn--secondary" href="cv.pdf" download="CV-Malick-Badiane-Designer-UI-UX.pdf"><span className="cv-long">Télécharger mon CV</span><span className="cv-court">Mon CV</span></a>
        </div>
        <p className="hero__proof hero__in" style={{ '--d': '450ms' }}>
          {mobile ? 'Certifié Google UX Design' : PREUVE}
        </p>
        </div>
        <figure className="hero__portrait hero__in" style={{ '--d': '200ms' }}>
          <span className="cadre__bois">
            <span className="cadre__toile" style={{ '--ratio': '4 / 5' }}>
              <img src="images/malick.jpg" alt="Portrait de Malick Badiane" />
            </span>
          </span>
        </figure>
      </div>
      {mobile && (
        <a className="hero__flot hero__in" style={{ '--d': '550ms' }} href="#/projets/jang-ia" aria-label="Voir le projet Jàng IA">
          <img src="images/jang-ecran-1.webp" alt="" width="804" height="1748" />
          <img src="images/jang-ecran-2.webp" alt="" width="804" height="1748" />
        </a>
      )}
    </section>
    </div>
    </div>
  )
}
