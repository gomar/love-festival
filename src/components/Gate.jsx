import { useState } from 'react'
import { unlock } from '@/lib/crypto'
import { surface } from '@/theme'
import { Art } from '@/components/Art'
import { LanguageToggle } from '@/components/LanguageToggle'

// Public page: every word here ships in the open bundle. Keep it free of private details.
export const GATE_BG = 'aqua'

export function Gate({ ui, lang, setLang, onUnlock }) {
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const input = e.target.passphrase
    setError(false)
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
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-5 px-[18px] pb-4 pt-8">
        <Art className="min-h-40 flex-1" />
        <h1 className="text-giant font-extrabold">{ui.hello}</h1>
        <p id="help">{ui.help}</p>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label htmlFor="passphrase" className="font-bold">{ui.passphrase}</label>
          <input
            id="passphrase"
            name="passphrase"
            type="password"
            autoComplete="current-password"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            aria-invalid={error}
            aria-describedby="help error"
            className="h-16 w-full rounded-none bg-creme px-5 text-body"
          />
          <p id="error" role="alert" className="font-bold empty:hidden">{error && ui.wrong}</p>
          <button disabled={busy} className="flex h-16 items-center justify-between bg-nuit px-5 font-bold text-creme disabled:opacity-60">
            {ui.enter} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p>{ui.lost}</p>
        <LanguageToggle lang={lang} setLang={setLang} />
      </div>
    </main>
  )
}
