import { useSyncExternalStore } from 'react'
import { es } from './data/profile'
import { en } from './data/profile.en'

export type Lang = 'es' | 'en'

const listeners = new Set<() => void>()

// Sin permiso para guardar (navegación privada), la elección dura lo que dura la página
const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
const save = (key: string, value: string) => { try { localStorage.setItem(key, value) } catch { /* sin guardar */ } }
const pick = <T extends string>(value: string | null, options: T[]) => options.find((o) => o === value)

// ?lang=en permite compartir la página ya en inglés
const fromLink = pick<Lang>(new URLSearchParams(location.search).get('lang'), ['es', 'en'])
if (fromLink) {
  save('lang', fromLink)
  // Ya quedó guardado: si siguiera en la dirección, pisaría un cambio posterior al recargar
  history.replaceState(null, '', location.pathname + location.hash)
}
let lang: Lang = fromLink ?? pick<Lang>(read('lang'), ['es', 'en']) ?? (navigator.language.startsWith('es') ? 'es' : 'en')

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function setLang(next: Lang) {
  lang = next
  save('lang', next)
  listeners.forEach((l) => l())
}

export const useLang = () => useSyncExternalStore(subscribe, () => lang)
export const useContent = () => (useLang() === 'en' ? en : es)
