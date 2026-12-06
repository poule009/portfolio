// Vagues « ce qui coule » : lignes roses fines qui ondulent lentement.
// Les trajets sont calculés ici, la boucle est faite en CSS (voir styles.css).

const PERIOD = 720 // largeur d'une ondulation complète

function ligne(y, amplitude, phase, largeur) {
  const pas = 24
  let d = ''
  for (let x = 0; x <= largeur; x += pas) {
    const yy = y + amplitude * Math.sin(((x + phase) / PERIOD) * Math.PI * 2)
    d += (x === 0 ? 'M' : 'L') + x + ' ' + yy.toFixed(1) + ' '
  }
  return d
}

const REGLAGES = [
  { y: 70, a: 22, p: 0, o: 0.9, w: 1.6 },
  { y: 95, a: 28, p: 140, o: 0.6, w: 1.4 },
  { y: 120, a: 24, p: 300, o: 0.45, w: 1.4 },
  { y: 145, a: 30, p: 460, o: 0.3, w: 1.2 },
  { y: 168, a: 20, p: 590, o: 0.2, w: 1.2 },
]

export function WaveBand({ animated = true }) {
  const largeur = PERIOD * 4 // deux fois la largeur visible, pour boucler sans saut
  return (
    <div className="wave-band" aria-hidden="true">
      <svg
        className={animated ? 'wave-band__svg is-animated' : 'wave-band__svg'}
        viewBox={`0 0 ${largeur} 220`}
        preserveAspectRatio="none"
      >
        {REGLAGES.map((r, i) => (
          <path
            key={i}
            d={ligne(r.y, r.a, r.p, largeur)}
            fill="none"
            style={{ stroke: `rgba(var(--eau-rgb), ${r.o * 0.7})` }}
            strokeWidth={r.w}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  )
}

// Petit séparateur ondulé entre deux sections
export function WaveLine() {
  const d = ligne(8, 4, 0, 1280)
  return (
    <svg className="wave-line" viewBox="0 0 1280 16" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="var(--bordure)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

// Bord ondulé en haut du pied de page
export function WaveEdge() {
  // On colore la partie HAUTE (couleur du fond de page) : le pied de page sombre apparaît sous la vague
  let d = 'M0 0 '
  for (let x = 0; x <= 1440; x += 20) {
    d += 'L' + x + ' ' + (19 + 10 * Math.sin((x / 360) * Math.PI * 2)).toFixed(1) + ' '
  }
  d += 'L1440 0 Z'
  return (
    <svg className="wave-edge" viewBox="0 0 1440 38" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="var(--fond)" />
    </svg>
  )
}
