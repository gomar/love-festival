import { useEffect, useState } from 'react'
import { hasCachedKey, unlockFromCache } from '@/lib/crypto'
import { initialLang, saveLang, UI } from '@/i18n'
import { COLORS, surface } from '@/theme'
import { Gate, GATE_BG } from '@/components/Gate'
import { HomeLink, Nav } from '@/components/Nav'
import { Heart } from '@/components/icons'
import { Hero } from '@/components/Hero'
import { Block } from '@/components/Block'
import { ReplyForm } from '@/components/ReplyForm'
import { LanguageToggle } from '@/components/LanguageToggle'

export default function App() {
  const [content, setContent] = useState(null) // decrypted { event, sections: [...] }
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
  const isHome = section === content?.sections[0]
  if (checking) return null
  if (!content) return <Gate ui={ui} lang={lang} setLang={setLang} onUnlock={setContent} />

  return (
    <div className="relative flex min-h-dvh flex-col">
      <Nav sections={content.sections} section={section} ui={ui} lang={lang} setLang={setLang} />
      <main key={section.id} className="flex flex-1 flex-col">
        {section.form ? (
          <ReplyForm section={section} ui={ui} lang={lang} content={content} />
        ) : (
          <>
            <Hero section={section} lang={lang} content={content} />
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} joined={section.blocks[i - 1]?.bg === block.bg} page={section.id} lang={lang} content={content} />
            ))}
          </>
        )}
      </main>
      <footer style={surface(section.bg === 'corail' && !isHome ? 'creme' : 'corail')}>
        <div className="mx-auto flex h-bar max-w-2xl items-center justify-between px-md">
          {!isHome && <HomeLink home={content.sections[0]} lang={lang} />}
          <p className="flex items-center gap-xs font-bold">
            {ui.footer} <span className="sr-only">love</span><Heart />
          </p>
          <LanguageToggle lang={lang} setLang={setLang} />
        </div>
      </footer>
    </div>
  )
}
