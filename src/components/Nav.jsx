import { useEffect, useRef, useState } from 'react'
import { LanguageToggle } from '@/components/LanguageToggle'
import { Burger, Cross } from '@/components/icons'
import { Badge, Logo, Tape } from '@/components/Tape'
import { surface } from '@/theme'

function IconButton({ label, className = '', children, ...props }) {
  return (
    <button aria-label={label} className={`grid h-tap w-tap place-items-center ${className}`} {...props}>
      {children}
    </button>
  )
}

// 8 of margin + the empty edge of a 44 button: the icons line up with the text below.
const BAR = 'mx-auto flex h-bar max-w-2xl items-center justify-between px-sm'

// Floating logo (the way home) and menu button + full-screen menu. Going back is the browser's job.
// Native <dialog>: focus trap, Escape and inert page for free.
export function Nav({ sections, section, ui, lang, setLang }) {
  const dialog = useRef(null)
  const close = () => dialog.current.close()
  const home = sections[0]

  // At the top, the page's own color does the contrast. Once scrolled, anything can pass below:
  // the buttons bring their own light background.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 0)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  const float = {
    className: `pointer-events-auto rounded-full transition-colors duration-300 ${scrolled ? 'bg-creme/70 backdrop-blur' : ''}`,
    style: { color: surface(scrolled ? 'creme' : section.bg).color },
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20">
        <div className={BAR}>
          {/* The home page already has it in giant. */}
          {section === home ? <span /> : (
            <a href={`#${home.id}`} {...float} className={`flex h-tap items-center px-sm ${float.className}`}>
              <Logo bg={scrolled ? 'creme' : section.bg} /><span className="sr-only">, {home.label[lang]}</span>
            </a>
          )}
          <IconButton label={ui.menu} onClick={() => dialog.current.showModal()} {...float}><Burger size={22} /></IconButton>
        </div>
      </header>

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
                        if (s === section) { // already here: back to the top, not a new step
                          e.preventDefault()
                          scrollTo(0, 0)
                        }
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
