import { useEffect, useLayoutEffect, useState } from 'react'
import { memory } from '@/lib/memory'

// "#page" or "#page/question". Each step of the visit gets a number in the browser history, so going
// back (the browser's arrow or a swipe) lands exactly where the guest left the page. So does the way
// home: the guest picks up the list where they were. `home` is undefined until the content is open.
const read = () => ({ hash: location.hash.slice(1), step: history.state?.step })

export function useRoute(home) {
  const [route, setRoute] = useState(() => {
    history.scrollRestoration = 'manual'
    if (history.state?.step === undefined) {
      // A fresh arrival (link, typed address): places kept from an earlier visit mean nothing here.
      history.replaceState({ step: 0 }, '')
      memory.scroll = {}
      delete memory.home
    }
    return read()
  })

  useEffect(() => {
    let step = history.state.step
    const isHome = () => ['', home].includes(location.hash.slice(1))
    const onScroll = () => {
      memory.scroll[step] = scrollY
      if (isHome()) memory.home = scrollY
    }
    const onPop = () => {
      // No number yet: a link was just followed, this is a new step.
      if (history.state?.step === undefined) {
        history.replaceState({ step: step + 1 }, '')
        if (isHome()) memory.scroll[step + 1] = memory.home
        else delete memory.scroll[step + 1]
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
  }, [home])

  // Known step: same place as before. New one: the question the link points to, or the top.
  useLayoutEffect(() => {
    if (!home) return
    const saved = memory.scroll[route.step]
    const question = route.hash.includes('/') && document.getElementById(route.hash)
    if (saved === undefined && question) question.scrollIntoView()
    else scrollTo(0, saved ?? 0)
  }, [route, home])

  return route
}
