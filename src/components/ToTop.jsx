import { useEffect, useState } from 'react'
import { Up } from '@/components/icons'

// On every page that scrolls, even a little.
export function ToTop({ label }) {
  const [scrolls, setScrolls] = useState(false)
  useEffect(() => {
    const page = document.documentElement
    const check = () => setScrolls(page.scrollHeight > innerHeight)
    const watch = new ResizeObserver(check)
    watch.observe(page)
    addEventListener('resize', check)
    return () => {
      watch.disconnect()
      removeEventListener('resize', check)
    }
  }, [])
  if (!scrolls) return null

  function up() {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    document.querySelector('main').focus({ preventScroll: true }) // keyboards go up too
  }
  return <button aria-label={label} onClick={up} className="col-start-2 row-start-1 grid h-tap w-tap place-items-center"><Up /></button>
}
