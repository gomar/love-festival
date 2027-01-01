import { useState } from 'react'
import { sendReply } from '@/lib/reply'
import { Band } from '@/components/Band'
import { Field } from '@/components/Field'
import { Hero } from '@/components/Hero'
import { Minus, Plus, Send } from '@/components/icons'
import { Pill } from '@/components/Pill'

// One question, one answer. `hideLabel` when the page title already asks it.
function Choices({ name, label, hideLabel, options, lang, filled, ...props }) {
  return (
    <fieldset className="flex flex-col gap-sm">
      <legend className={hideLabel ? 'sr-only' : 'float-left text-label font-extrabold'}>{label}</legend>
      {Object.entries(options).map(([value, text]) => (
        <label
          key={value}
          className={`flex min-h-control cursor-pointer items-center gap-md border border-nuit px-md font-bold has-[:checked]:shadow-[inset_0_0_0_2px] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[3px] ${filled ? 'bg-creme' : ''}`}
        >
          <input type="radio" name={name} value={value} className="radio focus-visible:outline-none" {...props} />
          {text[lang]}
        </label>
      ))}
    </fieldset>
  )
}

const MAX = 20

function Counter({ name, label, min, start, ui }) {
  const [n, setN] = useState(start)
  const step = (by) => setN(Math.min(MAX, Math.max(min, Number(n) + by)))
  const round = 'grid h-tap w-tap place-items-center rounded-full border-thin border-nuit aria-disabled:opacity-35'
  return (
    <div className="flex items-center justify-between gap-md">
      <label htmlFor={name} className="font-bold">{label}</label>
      <div className="flex items-center">
        {/* aria-disabled, not disabled: the button keeps the focus when it reaches the limit. */}
        <button type="button" aria-label={`${ui.less} (${label})`} aria-disabled={n <= min} className={round} onClick={() => step(-1)}><Minus /></button>
        <input id={name} name={name} type="number" inputMode="numeric" min={min} max={MAX} required value={n} onChange={(e) => setN(e.target.value)}
          className="h-tap w-tap rounded-none bg-transparent text-center text-label font-extrabold" />
        <button type="button" aria-label={`${ui.more} (${label})`} aria-disabled={n >= MAX} className={round} onClick={() => step(1)}><Plus /></button>
      </div>
    </div>
  )
}

// The whole reply page: the question in the header, then the details in the block below.
// Only a "yes" gets the detailed questions.
export function ReplyForm({ section, ui, lang, content }) {
  const f = section.form
  const [coming, setComing] = useState(null)
  const [missing, setMissing] = useState(false)
  const [state, setState] = useState('idle') // idle | busy | failed

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const reply = Object.fromEntries(new FormData(form))
    if (!reply.names.trim()) {
      setMissing(true)
      form.names.focus()
      return
    }
    setState('busy')
    try {
      await sendReply({ ...reply, lang })
      location.hash = coming // the thank-you pages are called "yes", "maybe" and "no"
    } catch {
      setState('failed')
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col">
      <Hero section={section} lang={lang} content={content}>
        <Choices name="coming" label={section.title[lang]} hideLabel options={f.coming} lang={lang} filled required onChange={(e) => setComing(e.target.value)} />
      </Hero>

      {coming && (
        <Band bg="creme" gap="gap-lg">
          <Field id="names" label={f.names.label[lang]} error={missing && f.names.error[lang]}>
            <input id="names" name="names" autoComplete="name" maxLength={200} aria-invalid={missing} aria-describedby="names-error"
              onChange={() => setMissing(false)} className="field" />
          </Field>

          {coming === 'yes' && (
            <>
              <fieldset className="flex flex-col gap-sm">
                <legend className="float-left text-label font-extrabold">{f.count.label[lang]}</legend>
                <Counter name="adults" label={f.count.adults[lang]} min={1} start={2} ui={ui} />
                <Counter name="kids" label={f.count.kids[lang]} min={0} start={0} ui={ui} />
              </fieldset>
              <Field id="diet" label={f.diet.label[lang]} help={f.diet.help[lang]}>
                <input id="diet" name="diet" maxLength={500} aria-describedby="diet-help" className="field" />
              </Field>
              <Choices name="saturday" label={f.saturday.label[lang]} options={f.saturday.options} lang={lang} />
              <Choices name="sleep" label={f.sleep.label[lang]} options={f.sleep.options} lang={lang} />
            </>
          )}

          <Field id="note" label={f.note.label[lang]} help={(coming === 'maybe' ? f.note.helpMaybe : f.note.help)[lang]}>
            <textarea id="note" name="note" rows={4} maxLength={2000} aria-describedby="note-help" className="field resize-none py-md" />
          </Field>

          <div className="flex flex-col gap-md">
            <p role="alert" className="border-thick border-corail px-sm py-xs font-bold empty:hidden">{state === 'failed' && f.error[lang]}</p>
            <Pill as="button" solid icon={Send} disabled={state === 'busy'}>{f.submit[lang]}</Pill>
            <p>{f.after[lang]}</p>
          </div>
        </Band>
      )}
    </form>
  )
}
