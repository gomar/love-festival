import { LANGS } from '@/i18n'

// Lives in the menu, the footer and the gate. Persists via saveLang in App.
export function LanguageToggle({ lang, setLang, className = '-ml-3', pad = 'px-3' }) {
  return (
    <div className={`flex ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l}
          lang={l}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
          className={`h-12 font-bold uppercase ${pad} ${l === lang ? 'underline underline-offset-4' : ''}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
