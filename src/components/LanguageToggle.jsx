import { LANGS } from '@/i18n'

// Lives in the menu, the footer and the gate. Persists via saveLang in App.
export function LanguageToggle({ lang, setLang }) {
  return (
    <div className="-ml-3 flex">
      {LANGS.map((l) => (
        <button
          key={l}
          lang={l}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
          className={`h-12 min-w-12 px-3 font-bold uppercase ${l === lang ? 'underline decoration-2 underline-offset-4' : ''}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
