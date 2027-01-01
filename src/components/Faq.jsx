import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Entry } from '@/components/Entry'

// One question open at a time. The one you tap never moves on screen: when the answer above it folds,
// the page scrolls by the same amount in the same frame. If there isn't enough page left to scroll,
// we add the missing space at the top or at the bottom of the list.
export function Faq({ items, page, hash, lang, content }) {
  const list = useRef(null)
  // The open question is in the address ("#page/question"), the added space in the history entry:
  // going back finds the list as it was. No question in the address: the first one is open.
  const [open, setOpen] = useState(() => (hash.includes('/') ? hash.split('/')[1] : items[0].id))
  const [start] = useState(() => history.state?.room)

  function toggle(e, id) {
    e.preventDefault() // we open and close, not <details>
    const title = e.currentTarget
    const before = title.getBoundingClientRect().top
    const next = open === id ? '' : id
    flushSync(() => setOpen(next))

    const room = list.current.style
    room.paddingTop = room.paddingBottom = ''
    const target = scrollY + title.getBoundingClientRect().top - before
    const max = document.documentElement.scrollHeight - innerHeight
    if (target < 0) room.paddingTop = `${-target}px`
    if (target > max) room.paddingBottom = `${target - max}px`
    scrollTo({ top: target, behavior: 'instant' })
    const { paddingTop, paddingBottom } = room
    history.replaceState({ ...history.state, room: { paddingTop, paddingBottom } }, '', `#${page}/${next}`)
  }

  return (
    <div ref={list} style={start} className="-mb-lg [overflow-anchor:none]">
      {items.map((item) => (
        <details key={item.id} id={`${page}/${item.id}`} open={open === item.id} className="group scroll-mt-bar border-t border-current">
          <summary onClick={(e) => toggle(e, item.id)} className="flex cursor-pointer items-center justify-between gap-md py-lg text-title font-extrabold group-open:pb-md">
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
