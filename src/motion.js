import { useEffect, useState } from 'react'

// Mode « calme » : coupe toutes les animations non essentielles.
// Il suit le réglage du système (« réduire les animations ») et la personne
// peut le changer elle-même avec le bouton de l'en-tête (choix mémorisé).
const systeme = window.matchMedia('(prefers-reduced-motion: reduce)')

export function lireCalme() {
  try {
    const choix = localStorage.getItem('calme')
    if (choix === '1') return true
    if (choix === '0') return false
  } catch (e) {
    /* stockage indisponible : on suit le système */
  }
  return systeme.matches
}

function appliquer() {
  document.documentElement.dataset.calme = lireCalme() ? 'true' : 'false'
  window.dispatchEvent(new Event('calme-change'))
}

export function definirCalme(valeur) {
  try {
    localStorage.setItem('calme', valeur ? '1' : '0')
  } catch (e) {
    /* on ignore */
  }
  appliquer()
}

export function useCalme() {
  const [calme, setCalme] = useState(lireCalme)
  useEffect(() => {
    const maj = () => setCalme(lireCalme())
    window.addEventListener('calme-change', maj)
    systeme.addEventListener('change', appliquer)
    return () => {
      window.removeEventListener('calme-change', maj)
      systeme.removeEventListener('change', appliquer)
    }
  }, [])
  return calme
}
