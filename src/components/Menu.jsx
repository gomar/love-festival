import { useRef } from 'react'
import { LanguageToggle } from '@/components/LanguageToggle'

// Full-screen menu. Native <dialog>: focus trap, Escape and inert page for free.
export function Menu({ sections, section, ui, lang, setLang }) {
  const dialog = useRef(null)
  const close = () => dialog.current.close()
  return (
    <>
      <button
        aria-label={ui.menu}
        onClick={() => dialog.current.showModal()}
        className={`absolute right-2 top-2 z-20 grid h-12 w-12 place-items-center ${section.bg === 'nuit' ? 'text-creme' : 'text-nuit'}`}
      >
        <svg aria-hidden="true" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M0 9h28M0 19h28" />
        </svg>
      </button>

      <dialog ref={dialog} aria-label={ui.menu} className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-nuit text-creme">
        <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-between gap-8 px-[18px] pb-4 pt-16">
          <button aria-label={ui.close} onClick={close} className="absolute right-2 top-2 grid h-12 w-12 place-items-center">
            <svg aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M2 2l20 20M22 2L2 22" />
            </svg>
          </button>
          <nav>
            <ul className="flex flex-col gap-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={close}
                    aria-current={s === section ? 'page' : undefined}
                    className="inline-flex items-center gap-3 py-1 text-display font-extrabold"
                  >
                    <span className={s === section ? 'tape bg-corail px-3 pb-2 pt-1 text-nuit' : ''}>{s.label[lang]}</span>
                    {s.badge && <span className="tape bg-aqua px-2 py-0.5 text-body font-bold text-nuit">{s.badge[lang]}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageToggle lang={lang} setLang={setLang} />
        </div>
      </dialog>
    </>
  )
}
