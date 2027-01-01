import { useEffect, useLayoutEffect, useState } from 'react'
import { memory } from '@/lib/memory'

// "#page" or "#page/question". One rule: a link always opens a fresh page, and only going back
// (our arrow, the browser's, a swipe) finds it as the guest left it. So every step of the visit gets
// a number in the browser history, and what we remember is filed under that number.
const read = () => ({ hash: location.hash.slice(1), step: history.state?.step })

export function useRoute(ready) {
  const [route, setRoute] = useState(() => {
    history.scrollRestoration = 'manual'
    if (history.state?.step === undefined) {
      // A fresh arrival (link, typed address): forget the earlier visit.
      history.replaceState({ step: 0 }, '')
      memory.scroll = {}
      memory.faq = {}
      memory.reply = {}
    }
    return read()
  })

  useEffect(() => {
    let step = history.state.step
    const onScroll = () => { memory.scroll[step] = scrollY }
    const onPop = () => {
      // No number yet: a link was just followed, this is a new step.
      if (history.state?.step === undefined) {
        history.replaceState({ step: step + 1 }, '')
        delete memory.scroll[step + 1]
        delete memory.faq[step + 1]
        delete memory.reply[step + 1]
      }
      step = history.state.step
      setRoute(read())
      // Screen readers and keyboards start from the new page, not from the link that is gone.
      requestAnimationFrame(() => document.querySelector('main')?.focus({ preventScroll: true }))
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('popstate', onPop)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('popstate', onPop)
    }
  }, [])

  // Known step: same place as before. New one: the question the link points to, or the top.
  useLayoutEffect(() => {
    if (!ready) return
    const saved = memory.scroll[route.step]
    const question = route.hash.includes('/') && document.getElementById(route.hash)
    if (saved === undefined && question) question.scrollIntoView()
    else scrollTo(0, saved ?? 0)
  }, [route, ready])

  return route
}
