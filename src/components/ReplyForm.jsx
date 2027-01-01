import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { memory } from '@/lib/memory'
import { sendReply } from '@/lib/reply'
import { Band } from '@/components/Band'
import { Field } from '@/components/Field'
import { Hero } from '@/components/Hero'
import { Minus, Plus, Send } from '@/components/icons'
import { Pill } from '@/components/Pill'

// One question, one answer. `hideLabel` when the page title already asks it.
function Choices({ name, saved, label, hideLabel, options, lang, filled, ...props }) {
  return (
    <fieldset className="flex flex-col gap-sm">
      <legend className={hideLabel ? 'sr-only' : 'mb-md text-label font-extrabold'}>{label}</legend>
      {Object.entries(options).map(([value, text]) => (
        <label
          key={value}
          className={`flex min-h-control cursor-pointer items-center gap-md rounded border border-nuit px-md font-bold has-[:checked]:shadow-[inset_0_0_0_2px] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[3px] ${filled ? 'bg-creme' : ''}`}
        >
          <input type="radio" name={name} value={value} defaultChecked={saved[name] === value} className="radio focus-visible:outline-none" {...props} />
          {text[lang]}
        </label>
      ))}
    </fieldset>
  )
}

const MAX = 20

function Counter({ name, saved, label, min, start, ui }) {
  const [n, setN] = useState(saved[name] ?? start)
  const step = (by) => setN((saved[name] = Math.min(MAX, Math.max(min, Number(n) + by))))
  const round = 'grid h-tap w-tap place-items-center rounded-full border-thin border-nuit aria-disabled:opacity-35'
  return (
    <div className="flex items-center gap-md">
      <div className="flex items-center">
        {/* aria-disabled, not disabled: the button keeps the focus when it reaches the limit. */}
        <button type="button" aria-label={`${ui.less} (${label})`} aria-disabled={n <= min} className={round} onClick={() => step(-1)}><Minus /></button>
        <input id={name} name={name} type="number" inputMode="numeric" min={min} max={MAX} required value={n} onChange={(e) => setN(e.target.value)}
          className="h-tap w-tap rounded-none bg-transparent text-center text-label font-extrabold" />
        <button type="button" aria-label={`${ui.more} (${label})`} aria-disabled={n >= MAX} className={round} onClick={() => step(1)}><Plus /></button>
      </div>
      <label htmlFor={name} className="font-bold">{label}</label>
    </div>
  )
}

// Spacing, same in the header and below: 48 between questions, 16 from a question to its answer,
// 8 between answers.
// The whole reply page: the question in the header, then the details in the block below.
// Only a "yes" gets the detailed questions.
export function ReplyForm({ section, step, ui, lang, content }) {
  const f = section.form
  const saved = (memory.reply[step] ??= {}) // empty, unless the guest came back to this page
  const [coming, setComing] = useState(saved.coming ?? null)
  const [missing, setMissing] = useState(false)
  const [state, setState] = useState('idle') // idle | busy | failed

  // A tap on "yes" leads straight to the next question. Not with a keyboard: arrows only browse the answers.
  const tapped = useRef(false)
  function choose(e) {
    flushSync(() => setComing(e.target.value))
    if (e.target.value !== 'yes' || !tapped.current) return
    const { names } = e.target.form // focus right away: phones only open the keyboard during the tap
    names.focus({ preventScroll: true })
    names.parentElement.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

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
      await sendReply(f.to, { ...reply, lang })
      location.hash = coming // the thank-you pages are called "yes", "maybe" and "no"
    } catch {
      setState('failed')
    }
  }

  // A new answer keeps the old details.
  const remember = (e) => Object.assign(saved, Object.fromEntries(new FormData(e.currentTarget)))

  return (
    <form onSubmit={submit} onInput={remember} onPointerDown={() => { tapped.current = true }} onKeyDown={() => { tapped.current = false }} className="flex flex-1 flex-col">
      <Hero section={section} lang={lang} content={content}>
        <Choices saved={saved} name="coming" label={section.title[lang]} hideLabel options={f.coming} lang={lang} filled required onChange={choose} />
      </Hero>

      {coming && (
        <Band bg="creme" gap="gap-xl">
          <Field id="names" label={f.names.label[lang]} error={missing && f.names.error[lang]}>
            <input id="names" name="names" defaultValue={saved.names} autoComplete="name" maxLength={200} aria-invalid={missing} aria-describedby="names-error"
              onChange={() => setMissing(false)} className="field" />
          </Field>

          {coming === 'yes' && (
            <>
              <fieldset className="flex flex-col gap-sm">
                <legend className="mb-md text-label font-extrabold">{f.count.label[lang]}</legend>
                <Counter saved={saved} name="adults" label={f.count.adults[lang]} min={1} start={2} ui={ui} />
                <Counter saved={saved} name="kids" label={f.count.kids[lang]} min={0} start={0} ui={ui} />
              </fieldset>
              <Field id="diet" label={f.diet.label[lang]} help={f.diet.help[lang]}>
                <input id="diet" name="diet" defaultValue={saved.diet} maxLength={500} aria-describedby="diet-help" className="field" />
              </Field>
              <Choices saved={saved} name="sleep" label={f.sleep.label[lang]} options={f.sleep.options} lang={lang} />
            </>
          )}

          <Field id="note" label={f.note.label[lang]} help={(coming === 'maybe' ? f.note.helpMaybe : f.note.help)[lang]}>
            <textarea id="note" name="note" defaultValue={saved.note} rows={4} maxLength={2000} aria-describedby="note-help" className="field resize-none py-md" />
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
