import { useEffect, useState } from 'react'

const tel = window.matchMedia('(max-width: 700px)')

export function useMobile() {
  const [m, setM] = useState(tel.matches)
  useEffect(() => {
    const maj = () => setM(tel.matches)
    tel.addEventListener('change', maj)
    return () => tel.removeEventListener('change', maj)
  }, [])
  return m
}
