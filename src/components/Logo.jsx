// Symbole provisoire (le vrai logo AIRA sera ajouté en SVG dans public/images/logo.svg)
export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#accueil" aria-label="Malick Badiane, accueil">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <circle cx="14" cy="14" r="13" fill="none" stroke="var(--rose)" strokeWidth="2.4" />
        <path d="M6 15c3-5 6 5 9 0s5-3 7-1" fill="none" stroke="var(--rose)" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span>Malick Badiane</span>
    </a>
  )
}

export function SectionLabel({ children }) {
  return (
    <p className="label">
      <span className="label__bar" aria-hidden="true" />
      {children}
    </p>
  )
}
