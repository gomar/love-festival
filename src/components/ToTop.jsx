import { useEffect, useState } from 'react'
import { Up } from '@/components/icons'

// Only on pages long enough to need it: at least half a screen to scroll.
export function ToTop({ label }) {
  const [long, setLong] = useState(false)
  useEffect(() => {
    const page = document.documentElement
    const watch = new ResizeObserver(() => setLong(page.scrollHeight > innerHeight * 1.5))
    watch.observe(page)
    return () => watch.disconnect()
  }, [])
  if (!long) return null

  function up() {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    document.querySelector('main').focus({ preventScroll: true }) // keyboards go up too
  }
  return <button aria-label={label} onClick={up} className="col-start-2 row-start-1 grid h-tap w-tap place-items-center"><Up /></button>
}
