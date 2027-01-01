import { useState } from 'react'
import { unlock } from '@/lib/crypto'
import { surface } from '@/theme'
import { Art } from '@/components/Art'
import { Pill } from '@/components/Pill'
import { LanguageToggle } from '@/components/LanguageToggle'

// Public page: every word here ships in the open bundle. Keep it free of private details.
export const GATE_BG = 'aqua'

export function Gate({ ui, lang, setLang, onUnlock }) {
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const input = e.target.passphrase
    setBusy(true)
    try {
      onUnlock(await unlock(input.value.trim()))
    } catch {
      setError(true)
      input.select()
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="min-h-dvh" style={surface(GATE_BG)}>
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-5 px-[18px] pb-3 pt-[18px]">
        <Art art="0. Porte entrouverte" className={error ? 'h-[min(260px,31dvh)]' : 'h-[min(300px,36dvh)]'} />
        <h1 className="text-giant font-extrabold">{ui.hello}</h1>
        <p id="help">{ui.help}</p>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label htmlFor="passphrase" className="font-bold">{ui.passphrase}</label>
          {/* After a miss the text shows, so the typo is easy to spot. */}
          <input
            id="passphrase"
            name="passphrase"
            type={error ? 'text' : 'password'}
            autoComplete="current-password"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            aria-invalid={error}
            aria-describedby="help error"
            className={`h-16 w-full rounded-none border-4 bg-creme px-4 text-body ${error ? 'border-corail' : 'border-creme'}`}
          />
          <p id="error" role="alert" className="bg-creme px-3 py-1.5 font-bold empty:hidden">{error && ui.wrong}</p>
          <Pill as="button" solid disabled={busy}>{ui.enter}</Pill>
        </form>
        <LanguageToggle lang={lang} setLang={setLang} className="-ml-3 mt-auto" />
      </div>
    </main>
  )
}
