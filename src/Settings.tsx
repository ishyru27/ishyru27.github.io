import { setLang, useContent, useLang } from './preferences'

/** Selector de idioma, siempre a mano. */
export function Settings() {
  const lang = useLang()
  const { ui } = useContent()
  return (
    <div className="settings" role="group" aria-label={ui.settings}>
      <button type="button" lang="es" aria-label="Español" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
      <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
    </div>
  )
}
