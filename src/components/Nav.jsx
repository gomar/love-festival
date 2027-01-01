import { useRef } from 'react'
import { LanguageToggle } from '@/components/LanguageToggle'
import { Back, Burger, Cross } from '@/components/icons'
import { Badge, Tape } from '@/components/Tape'

// Floats over every color, so it brings its own light background.
const FLOAT = 'rounded-full bg-creme/70 text-nuit backdrop-blur pointer-events-auto'

function IconButton({ label, onClick, className = '', children }) {
  return (
    <button aria-label={label} onClick={onClick} className={`grid h-tap w-tap place-items-center ${className}`}>
      {children}
    </button>
  )
}

const BAR = 'mx-auto flex h-bar max-w-2xl items-center justify-between px-md'

// Two floating buttons (back, menu) + full-screen menu. Native <dialog>: focus trap, Escape and inert page for free.
export function Nav({ sections, section, step, ui, lang, setLang }) {
  const dialog = useRef(null)
  const close = () => dialog.current.close()
  const home = sections[0]
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20">
        <div className={BAR}>
          {section !== home && (
            <IconButton label={ui.back} className={FLOAT} onClick={() => (step > 0 ? history.back() : location.assign(`#${home.id}`))}>
              <Back />
            </IconButton>
          )}
          <IconButton label={ui.menu} className={`ml-auto ${FLOAT}`} onClick={() => dialog.current.showModal()}><Burger size={22} /></IconButton>
        </div>
      </div>

      <dialog ref={dialog} aria-label={ui.menu} className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-nuit text-creme">
        <div className="flex min-h-full flex-col">
          <div className={`${BAR} w-full`}>
            <IconButton label={ui.close} className="ml-auto" onClick={close}><Cross /></IconButton>
          </div>
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between gap-lg px-md pb-md">
            <nav>
              <ul className="flex flex-col gap-md">
                {sections.filter((s) => !s.hidden).map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => {
                        if (s === section) e.preventDefault() // already here: not a new step to go back from
                        close()
                      }}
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
