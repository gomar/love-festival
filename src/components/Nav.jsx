import { useRef } from 'react'
import { LanguageToggle } from '@/components/LanguageToggle'
import { Back, Burger, Cross } from '@/components/icons'
import { Tape } from '@/components/Tape'

export function HomeLink({ home, lang }) {
  return (
    <a href={`#${home.id}`} className="-my-3 flex h-12 items-center gap-2 text-label font-extrabold">
      <Back /> {home.label[lang]}
    </a>
  )
}

// Top bar + full-screen menu. Native <dialog>: focus trap, Escape and inert page for free.
export function Nav({ sections, section, ui, lang, setLang }) {
  const dialog = useRef(null)
  const close = () => dialog.current.close()
  const home = sections[0]
  return (
    <>
      <div className={`absolute inset-x-0 top-0 z-20 ${section.bg === 'nuit' ? 'text-creme' : 'text-nuit'}`}>
        <div className="mx-auto flex h-16 max-w-2xl items-center pl-[18px] pr-2">
          {section !== home && <HomeLink home={home} lang={lang} />}
          <button aria-label={ui.menu} onClick={() => dialog.current.showModal()} className="ml-auto grid h-12 w-12 place-items-center">
            <Burger />
          </button>
        </div>
      </div>

      <dialog ref={dialog} aria-label={ui.menu} className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-nuit text-creme">
        <div className="relative mx-auto flex min-h-full max-w-2xl flex-col justify-between gap-8 px-[18px] pb-3 pt-[72px]">
          <button aria-label={ui.close} onClick={close} className="absolute right-2 top-2 grid h-12 w-12 place-items-center">
            <Cross />
          </button>
          <nav>
            <ul className="flex flex-col gap-4">
              {sections.filter((s) => !s.hidden).map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={close}
                    aria-current={s === section ? 'page' : undefined}
                    className="flex w-fit items-center gap-3 text-display font-extrabold"
                  >
                    {s === section ? <Tape bg="corail" className="px-3 py-1">{s.label[lang]}</Tape> : s.label[lang]}
                    {s.badge && <Tape bg="aqua" className="shrink-0 px-2 py-0.5 text-body font-bold">{s.badge[lang]}</Tape>}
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
