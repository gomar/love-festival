import { useEffect, useState } from 'react'
import { hasCachedKey, unlockFromCache } from '@/lib/crypto'
import { initialLang, saveLang, UI } from '@/i18n'
import { useRoute } from '@/lib/useRoute'
import { COLORS } from '@/theme'
import { Gate, GATE_BG } from '@/components/Gate'
import { Nav } from '@/components/Nav'
import { Heart } from '@/components/icons'
import { Hero } from '@/components/Hero'
import { Block } from '@/components/Block'
import { ReplyForm } from '@/components/ReplyForm'
import { LanguageToggle } from '@/components/LanguageToggle'
import { PageLinks } from '@/components/PageLinks'
import { ToTop } from '@/components/ToTop'

export default function App() {
  const [content, setContent] = useState(null) // decrypted { event, sections: [...] }
  const [checking, setChecking] = useState(hasCachedKey) // return visit: don't flash the gate
  const [lang, setLangState] = useState(initialLang)
  const { hash, step } = useRoute(!!content)

  useEffect(() => {
    unlockFromCache().then(setContent).finally(() => setChecking(false))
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

  function setLang(l) {
    setLangState(l)
    saveLang(l)
  }

  const ui = UI[lang]
  const home = section === content?.sections[0]
  if (checking) return null
  if (!content) return <Gate ui={ui} lang={lang} setLang={setLang} onUnlock={setContent} />

  return (
    <div className="relative flex min-h-dvh flex-col">
      <Nav sections={content.sections} section={section} step={step} ui={ui} lang={lang} setLang={setLang} />
      <main key={step} tabIndex={-1} className="flex flex-1 flex-col overflow-x-clip outline-none">
        {section.form ? (
          <ReplyForm section={section} step={step} ui={ui} lang={lang} content={content} />
        ) : (
          <>
            <Hero section={section} lang={lang} content={content} />
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} joined={section.blocks[i - 1]?.bg === block.bg} above={section.blocks[i - 1]?.bg ?? section.bg} page={section.id} hash={hash} step={step} lang={lang} content={content} />
            ))}
          </>
        )}
      </main>
      {/* No color of its own: it sits on the last block, which leaves room for it (see Band and Drawing).
          Signature and language on the home page, which already lists the others. Elsewhere, the pages around. */}
      {!section.blocks.at(-1)?.art?.whole && (
        <footer className="absolute inset-x-0 bottom-0">
          <div className="mx-auto grid h-bar max-w-2xl grid-cols-[1fr_auto_1fr] items-center px-md">
            {home && <p className="flex items-center gap-xs font-bold">{ui.footer} <span className="sr-only">love</span><Heart /></p>}
            <ToTop label={ui.top} />
            {!home && <PageLinks sections={content.sections} section={section} ui={ui} lang={lang} />}
            {home && <div className="col-start-3 justify-self-end"><LanguageToggle lang={lang} setLang={setLang} /></div>}
          </div>
        </footer>
      )}
    </div>
  )
}
