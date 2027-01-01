import { useEffect, useState } from 'react'
import { hasCachedKey, unlockFromCache } from '@/lib/crypto'
import { initialLang, saveLang, UI } from '@/i18n'
import { COLORS, surface } from '@/theme'
import { Gate, GATE_BG } from '@/components/Gate'
import { Menu } from '@/components/Menu'
import { Hero } from '@/components/Hero'
import { Block } from '@/components/Block'
import { LanguageToggle } from '@/components/LanguageToggle'

export default function App() {
  const [content, setContent] = useState(null) // decrypted { contact, sections: [...] }
  const [checking, setChecking] = useState(hasCachedKey) // return visit: don't flash the gate
  const [lang, setLangState] = useState(initialLang)
  const [hash, setHash] = useState(location.hash.slice(1)) // "page" or "page/question"

  useEffect(() => {
    unlockFromCache().then(setContent).finally(() => setChecking(false))
    const onHash = () => setHash(location.hash.slice(1))
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const [id] = hash.split('/')
  const section = content && (content.sections.find((s) => s.id === id) ?? content.sections[0])
  const bg = COLORS[section?.bg ?? GATE_BG]

  // Replacing the meta element (not just its value) forces Safari to repaint the top bar.
  useEffect(() => {
    if (checking) return
    document.documentElement.style.background = bg
    document.body.style.background = bg
    document.querySelector('meta[name=theme-color]')?.remove()
    const m = document.createElement('meta')
    m.name = 'theme-color'
    m.content = bg
    document.head.appendChild(m)
  }, [bg, checking])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // New page: start at the top, or at the question the link points to.
  useEffect(() => {
    if (!content) return
    const question = hash.includes('/') && document.getElementById(hash)
    if (question) {
      question.open = true
      question.scrollIntoView()
    } else scrollTo(0, 0)
  }, [hash, content])

  function setLang(l) {
    setLangState(l)
    saveLang(l)
  }

  const ui = UI[lang]
  if (checking) return null
  if (!content) return <Gate ui={ui} lang={lang} setLang={setLang} onUnlock={setContent} />

  return (
    <div className="relative flex min-h-dvh flex-col">
      <Menu sections={content.sections} section={section} ui={ui} lang={lang} setLang={setLang} />
      <main key={section.id} className="flex-1">
        <Hero section={section} lang={lang} />
        {section.blocks.map((block, i) => (
          <Block key={i} block={block} page={section.id} sections={content.sections} lang={lang} contact={content.contact} />
        ))}
      </main>
      <footer style={surface('nuit')}>
        <div className="mx-auto flex max-w-2xl items-center justify-between px-[18px] py-6">
          <LanguageToggle lang={lang} setLang={setLang} />
          <p className="font-bold">{ui.footer}</p>
        </div>
      </footer>
    </div>
  )
}
