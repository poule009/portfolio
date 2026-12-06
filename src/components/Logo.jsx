// Logo de Malick : deux vagues parallèles, un seul trait dans un carré noir aux bords arrondis
export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#accueil" aria-label="Malick Badiane, accueil">
      <svg width="44" height="44" viewBox="0 0 200 200" aria-hidden="true">
        <rect width="200" height="200" rx="44" fill="#202124" />
        <g transform="translate(100 100) scale(.74) translate(-100 -100)" fill="none" stroke="#fff" strokeWidth="12.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25.7 136.5C26.9 135.0 30.2 130.2 32.4 127.2C34.7 124.2 36.8 121.3 39.1 118.7C41.4 116.1 43.9 113.5 46.2 111.6C48.5 109.6 50.6 108.2 52.8 107.1C55.1 105.9 57.3 105.2 59.5 104.9C61.8 104.5 64.0 104.5 66.2 104.8C68.4 105.0 70.7 105.6 72.9 106.3C75.1 106.9 77.3 107.8 79.6 108.5C81.9 109.3 84.3 110.2 86.6 110.8C88.9 111.4 91.1 111.8 93.3 111.9C95.5 112.0 97.8 111.8 100.0 111.2C102.2 110.6 104.5 109.7 106.7 108.4C108.9 107.0 111.1 105.3 113.4 103.2C115.7 101.0 118.1 98.2 120.4 95.4C122.7 92.7 124.9 89.7 127.1 86.6C129.3 83.6 131.6 80.3 133.8 77.2C136.0 74.1 138.2 70.9 140.5 68.0C142.7 65.1 144.9 62.3 147.2 59.9C149.4 57.6 151.5 55.5 153.8 53.7C156.1 52.0 158.6 50.6 160.9 49.6C163.2 48.7 165.3 48.2 167.6 48.1C169.8 47.9 173.1 48.4 174.3 48.5" />
        <path d="M47.8 152.0C49.0 150.5 52.6 145.8 55.0 143.3C57.3 140.8 59.5 138.7 61.8 136.9C64.2 135.1 66.6 133.7 68.9 132.7C71.3 131.8 73.5 131.3 75.8 131.1C78.1 131.0 80.6 131.3 82.9 131.7C85.3 132.1 87.5 132.9 89.8 133.7C92.1 134.4 94.5 135.4 96.9 136.2C99.3 136.9 101.7 137.7 104.0 138.0C106.4 138.4 108.6 138.6 110.9 138.3C113.2 138.1 115.7 137.4 118.0 136.4C120.3 135.3 122.5 133.9 124.9 132.0C127.2 130.1 129.7 127.6 132.0 125.0C134.3 122.4 136.5 119.5 138.9 116.4C141.2 113.3 144.8 108.1 146.0 106.5" opacity="0.5" />
        </g>
      </svg>
      <span className="logo__nom">El Hadji Malick<br />Aidara Badiane</span>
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
