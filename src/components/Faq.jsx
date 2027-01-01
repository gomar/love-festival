import { Entry } from '@/components/Entry'
import { memory } from '@/lib/memory'

// Native <details>: each question opens and closes on its own, right where it is, and nothing else moves.
// On a fresh page, the question the link points to is open, or the first one.
// Going back finds them as the guest left them.
export function Faq({ items, page, hash, step, lang, content }) {
  const open = (memory.faq[step] ??= { [hash.split('/')[1] || items[0].id]: true })
  return (
    <div className="-mb-lg">
      {items.map((item) => (
        <details key={item.id} id={`${page}/${item.id}`} open={open[item.id]} onToggle={(e) => { open[item.id] = e.currentTarget.open }} className="group scroll-mt-bar border-t border-current">
          <summary className="flex cursor-pointer items-center justify-between gap-md py-lg text-title font-extrabold group-open:pb-md">
            {item.q[lang]}
            <span aria-hidden="true" className="group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden group-open:inline">–</span>
          </summary>
          <Entry item={item} className="pb-lg" lang={lang} content={content} />
        </details>
      ))}
    </div>
  )
}
