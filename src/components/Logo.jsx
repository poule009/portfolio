// Logo AIRA (le logo de Malick) à côté de son nom
export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#accueil" aria-label="Malick Badiane, accueil">
      <img src="images/logo/aira.svg" width="44" height="44" alt="" />
      <span className="logo__nom">El Hadji Malick<br />Aidara Badiane</span>
    </a>
  )
}
