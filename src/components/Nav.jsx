import { useRef } from 'react'
import { LanguageToggle } from '@/components/LanguageToggle'
import { Back, Burger, Cross } from '@/components/icons'
import { Badge, Tape } from '@/components/Tape'

export function HomeLink({ home, lang }) {
  return (
    <a href={`#${home.id}`} className="flex h-tap items-center gap-sm text-label font-extrabold">
      <Back /> {home.label[lang]}
    </a>
  )
}

function IconButton({ label, onClick, children }) {
  return (
    <button aria-label={label} onClick={onClick} className="-mr-sm ml-auto grid h-tap w-tap place-items-center">
      {children}
    </button>
  )
}

const BAR = 'mx-auto flex h-bar max-w-2xl items-center px-md'

// Top bar + full-screen menu. Native <dialog>: focus trap, Escape and inert page for free.
export function Nav({ sections, section, ui, lang, setLang }) {
  const dialog = useRef(null)
  const close = () => dialog.current.close()
  const home = sections[0]
  return (
    <>
      <div className={`absolute inset-x-0 top-0 z-20 ${section.bg === 'nuit' ? 'text-creme' : 'text-nuit'}`}>
        <div className={BAR}>
          {section !== home && <HomeLink home={home} lang={lang} />}
          <IconButton label={ui.menu} onClick={() => dialog.current.showModal()}><Burger /></IconButton>
        </div>
      </div>

      <dialog ref={dialog} aria-label={ui.menu} className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-nuit text-creme">
        <div className="flex min-h-full flex-col">
          <div className={`${BAR} w-full`}>
            <IconButton label={ui.close} onClick={close}><Cross /></IconButton>
          </div>
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between gap-lg px-md pb-md">
            <nav>
              <ul className="flex flex-col gap-md">
                {sections.filter((s) => !s.hidden).map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={close}
                      aria-current={s === section ? 'page' : undefined}
                      className="flex w-fit items-center gap-sm text-display font-extrabold"
                    >
                      {s === section ? <Tape bg="corail">{s.label[lang]}</Tape> : s.label[lang]}
                      {s.badge && <Badge>{s.badge[lang]}</Badge>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
        </div>
      </dialog>
    </>
  )
}
