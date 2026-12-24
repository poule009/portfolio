// Le reflet d'un tableau sur l'eau : il ondule quand on passe dessus.
export default function Reflet({ p, src, classe = '' }) {
  return (
    <span className={`reflet ${classe}`} style={{ background: p.couleur }} aria-hidden="true">
      {src && <img src={src} alt="" loading="lazy" />}
    </span>
  )
}
