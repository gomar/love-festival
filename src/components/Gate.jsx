import { useState } from 'react'
import { unlock } from '@/lib/crypto'
import { surface } from '@/theme'
import drawing from '@/assets/gate.webp'
import { Field } from '@/components/Field'
import { Enter } from '@/components/icons'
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
    <main style={surface(GATE_BG)}>
      <div className="mx-auto flex h-dvh max-w-2xl flex-col gap-md p-md">
        {/* Takes the room that is left, so the page never scrolls: it shrinks by itself when the error shows up. */}
        <img src={drawing} alt="" width="577" height="1000" className="max-h-[48dvh] min-h-[10rem] w-full flex-1 object-contain" />
        <h1 className="text-giant font-extrabold">{ui.hello}</h1>
        <form onSubmit={submit} className="flex flex-col gap-md">
          <Field id="passphrase" label={ui.passphrase} error={error && ui.wrong} errorClassName="bg-creme px-sm py-xs">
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
              aria-describedby="passphrase-error"
              className="field border-creme bg-creme"
            />
          </Field>
          <Pill as="button" solid icon={Enter} iconAfter disabled={busy}>{ui.enter}</Pill>
        </form>
        <div className="mt-auto"><LanguageToggle lang={lang} setLang={setLang} /></div>
      </div>
    </main>
  )
}
