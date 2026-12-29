import { setLang, setTheme, useContent, useLang, useTheme } from './preferences'

/** Idioma y modo claro u oscuro, siempre a mano. */
export function Settings() {
  const lang = useLang()
  const dark = useTheme() === 'dark'
  const { ui } = useContent()
  return (
    <div className="settings" role="group" aria-label={ui.settings}>
      <button type="button" lang="es" aria-label="Español" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
      <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      <button type="button" aria-label={dark ? ui.toLight : ui.toDark} title={dark ? ui.toLight : ui.toDark} onClick={() => setTheme(dark ? 'light' : 'dark')}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dark ? (
            <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
          ) : (
            <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
          )}
        </svg>
      </button>
    </div>
  )
}
