// Logo de Malick : deux vagues parallèles, un seul trait (couleur du texte, donc clair et sombre sans rien changer)
export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#accueil" aria-label="Malick Badiane, accueil">
      <svg width="42" height="42" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="12.76" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M26.4 123.4C27.7 121.8 31.8 116.7 34.5 113.6C37.2 110.6 39.8 107.6 42.6 105.1C45.3 102.6 48.3 100.3 51.0 98.7C53.8 97.1 56.4 96.2 59.1 95.6C61.8 95.1 64.5 95.2 67.2 95.6C69.9 96.0 72.6 96.9 75.3 98.0C78.1 99.1 81.0 100.8 83.8 102.2C86.6 103.6 89.2 105.2 91.9 106.5C94.6 107.7 97.3 109.0 100.0 109.7C102.7 110.4 105.4 110.9 108.1 110.7C110.8 110.6 113.4 110.1 116.2 108.9C119.0 107.8 121.9 105.9 124.7 103.7C127.4 101.6 130.1 98.9 132.8 96.1C135.5 93.2 138.2 89.9 140.9 86.7C143.6 83.4 146.2 80.0 149.0 76.7C151.7 73.5 154.7 69.9 157.4 67.2C160.2 64.4 162.8 61.9 165.5 60.0C168.2 58.1 172.3 56.4 173.6 55.7" />
        <path d="M46.1 144.3C47.5 143.0 51.5 138.5 54.0 136.2C56.6 133.8 59.1 131.9 61.7 130.4C64.3 128.9 67.0 127.8 69.6 127.3C72.2 126.7 74.6 126.7 77.2 127.0C79.8 127.3 82.5 128.1 85.1 129.1C87.7 130.0 90.1 131.4 92.7 132.7C95.3 134.0 98.0 135.6 100.6 136.9C103.3 138.2 105.9 139.6 108.5 140.5C111.1 141.3 113.6 142.0 116.2 142.2C118.7 142.4 121.5 142.2 124.1 141.5C126.6 140.8 129.1 139.7 131.7 138.1C134.3 136.5 137.0 134.2 139.6 131.8C142.2 129.4 144.6 126.6 147.2 123.7C149.8 120.7 153.8 115.7 155.1 114.1" opacity="0.4" />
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
