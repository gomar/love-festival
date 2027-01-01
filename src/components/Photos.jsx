import { useEffect, useState } from 'react'
import { UI } from '@/i18n'
import { Pause, Play } from '@/components/icons'

const SECONDS = 5

// A few photos that fade into each other. Pills on top: which one, and tap to choose.
// It stops as soon as the guest picks one, and never starts if the phone asks for less motion.
// A photo without `src` is a placeholder.
export function Photos({ photos, lang }) {
  const ui = UI[lang]
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setI((i + 1) % photos.length), SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [i, playing, photos.length])

  return (
    <div role="group" aria-label={ui.photos} className="relative aspect-[4/3] overflow-hidden rounded bg-nuit text-creme">
      {photos.map((photo, n) => (
        <div key={n} aria-hidden={n !== i} className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${n === i ? 'opacity-100' : 'opacity-0'}`}>
          {photo.src ? (
            <img src={photo.src} alt={photo.alt[lang]} className="h-full w-full object-cover" />
          ) : (
            <div className={`grid h-full place-items-center font-bold text-nuit ${['bg-aqua', 'bg-orange', 'bg-corail'][n % 3]}`}>{photo.alt[lang]}</div>
          )}
        </div>
      ))}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-nuit/60 to-transparent px-sm">
        <div className="flex">
          {photos.map((_, n) => (
            <button key={n} type="button" aria-label={`${ui.photo} ${n + 1}/${photos.length}`} aria-current={n === i} onClick={() => { setI(n); setPlaying(false) }} className="group grid h-tap min-w-[24px] place-items-center px-xs">
              <span className={`h-sm rounded-full bg-creme transition-all duration-500 motion-reduce:transition-none ${n === i ? 'w-lg' : 'w-sm opacity-60'}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label={playing ? ui.pause : ui.play} onClick={() => setPlaying(!playing)} className="grid h-tap w-tap place-items-center">
          {playing ? <Pause /> : <Play />}
        </button>
      </div>
    </div>
  )
}
