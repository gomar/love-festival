import { useRef, useState } from 'react'
import { surface } from '@/theme'
import { sendReply } from '@/lib/reply'
import { Hero } from '@/components/Hero'
import { Pill } from '@/components/Pill'

function Choice({ name, value, label, filled, ...props }) {
  return (
    <label className={`flex min-h-14 cursor-pointer items-center gap-3.5 border-2 border-nuit px-4 py-3 font-bold has-[:checked]:shadow-[inset_0_0_0_3px_#050b1f] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[3px] ${filled ? 'bg-creme' : ''}`}>
      <input type="radio" name={name} value={value} className="radio focus-visible:outline-none" {...props} />
      {label}
    </label>
  )
}

function Question({ q, name, lang }) {
  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="float-left text-label font-extrabold">{q.label[lang]}</legend>
      {Object.entries(q.options).map(([value, label]) => (
        <Choice key={value} name={name} value={value} label={label[lang]} />
      ))}
    </fieldset>
  )
}

function Counter({ name, label, min, start, ui }) {
  const input = useRef(null)
  const step = 'grid w-[52px] place-items-center'
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={name} className="font-bold">{label}</label>
      <div className="flex h-[60px] border-2 border-nuit text-title font-extrabold">
        <button type="button" aria-label={`${ui.less} (${label})`} className={step} onClick={() => input.current.stepDown()}>–</button>
        <input ref={input} id={name} name={name} type="number" inputMode="numeric" min={min} max="20" required defaultValue={start}
          className="w-[52px] rounded-none bg-transparent text-center" />
        <button type="button" aria-label={`${ui.more} (${label})`} className={step} onClick={() => input.current.stepUp()}>+</button>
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
        <fieldset className="flex flex-col gap-2.5">
          <legend className="sr-only">{section.title[lang]}</legend>
          {Object.entries(f.coming).map(([value, label]) => (
            <Choice key={value} name="coming" value={value} label={label[lang]} filled required onChange={() => setComing(value)} />
          ))}
        </fieldset>
      </Hero>

      {coming && (
        <section style={surface('creme')} className="flex-1">
          <div className="mx-auto flex max-w-2xl flex-col gap-7 px-[18px] pb-12 pt-10">
            <div className="flex flex-col gap-2.5">
              <label htmlFor="names" className="text-label font-extrabold">{f.names.label[lang]}</label>
              <input id="names" name="names" autoComplete="name" maxLength={200} aria-invalid={missing} aria-describedby="names-error"
                onChange={() => setMissing(false)} className={`field h-14 ${missing ? '!border-4 !border-corail' : ''}`} />
              <p id="names-error" role="alert" className="font-bold empty:hidden">{missing && f.names.error[lang]}</p>
            </div>

            {coming === 'yes' && (
              <>
                <fieldset className="flex flex-col gap-2.5">
                  <legend className="float-left text-label font-extrabold">{f.count.label[lang]}</legend>
                  <Counter name="adults" label={f.count.adults[lang]} min="1" start="2" ui={ui} />
                  <Counter name="kids" label={f.count.kids[lang]} min="0" start="0" ui={ui} />
                </fieldset>
                <div className="flex flex-col gap-2.5">
                  <div>
                    <label htmlFor="diet" className="block text-label font-extrabold">{f.diet.label[lang]}</label>
                    <p id="diet-help">{f.diet.help[lang]}</p>
                  </div>
                  <input id="diet" name="diet" maxLength={500} aria-describedby="diet-help" className="field h-14" />
                </div>
                <Question name="saturday" q={f.saturday} lang={lang} />
                <Question name="sleep" q={f.sleep} lang={lang} />
              </>
            )}

            <div className="flex flex-col gap-2.5">
              <div>
                <label htmlFor="note" className="block text-label font-extrabold">{f.note.label[lang]}</label>
                <p id="note-help">{f.note.help[lang]}</p>
              </div>
              <textarea id="note" name="note" maxLength={2000} aria-describedby="note-help" className="field h-32 resize-none py-3.5" />
            </div>

            <div className="flex flex-col gap-3.5">
              <p role="alert" className="border-4 border-corail px-3 py-1.5 font-bold empty:hidden">{state === 'failed' && f.error[lang]}</p>
              <Pill as="button" solid disabled={state === 'busy'}>{f.submit[lang]}</Pill>
              <p>{f.after[lang]}</p>
            </div>
          </div>
        </section>
      )}
    </form>
  )
}
