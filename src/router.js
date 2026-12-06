import { useEffect, useState } from 'react'

// Petit routeur par « # » (fonctionne tel quel sur GitHub Pages).
//   #/projets            → la galerie
//   #/projets/jang-ia    → la salle d'un projet
//   #/a-propos, #/contact → pages
//   tout le reste        → l'accueil (#projets, #parcours... restent des ancres)
function lire() {
  const h = window.location.hash
  if (h === '#/projets' || h === '#/projets/') return { nom: 'projets' }
  if (h === '#/a-propos') return { nom: 'apropos' }
  if (h === '#/contact') return { nom: 'contact' }
  const m = h.match(/^#\/projets\/([\w-]+)$/)
  if (m) return { nom: 'projet', id: m[1] }
  return { nom: 'accueil' }
}

export function useRoute() {
  const [route, setRoute] = useState(lire)
  useEffect(() => {
    const maj = () => setRoute(lire())
    window.addEventListener('hashchange', maj)
    return () => window.removeEventListener('hashchange', maj)
  }, [])
  return route
}
