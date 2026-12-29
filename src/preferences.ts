import { useSyncExternalStore } from 'react'
import { es } from './data/profile'
import { en } from './data/profile.en'

export type Lang = 'es' | 'en'
export type Theme = 'light' | 'dark'

const system = matchMedia('(prefers-color-scheme: dark)')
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
let theme = pick<Theme>(read('theme'), ['light', 'dark'])

function subscribe(listener: () => void) {
  listeners.add(listener)
  system.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    system.removeEventListener('change', listener)
  }
}
const notify = () => listeners.forEach((l) => l())

export function setLang(next: Lang) {
  lang = next
  save('lang', next)
  notify()
}

export function setTheme(next: Theme) {
  theme = next
  save('theme', next)
  document.documentElement.dataset.theme = next
  notify()
}

export const useLang = () => useSyncExternalStore(subscribe, () => lang)
export const useTheme = () => useSyncExternalStore(subscribe, () => theme ?? (system.matches ? 'dark' : 'light'))
export const useContent = () => (useLang() === 'en' ? en : es)
