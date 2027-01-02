import { surface } from '@/theme'

// A drawing cut by its frame (shoulders, legs), last on its page.
// Both sides are cut, so they must touch an edge: the phone's, or on wide screens a panel as wide as the text,
// like a poster on the color of the block above (`around`). `top`: the top is cut too, no space above it.
// `whole` is for a drawing that only touches the right edge: on wide screens it stays entire, on the right.
// That one follows a text, so it keeps its distance, and it rests on the bottom of the page (no footer there).
export function Drawing({ art, bg, around }) {
  if (art.whole) {
    return (
      <section style={surface(bg)} className="flex flex-1 items-end pt-lg">
        <img src={art.src} alt="" className="max-h-[85dvh] w-full object-contain object-right-bottom" />
      </section>
    )
  }
  return (
    <section style={surface(around)} className="flex flex-1">
      <div style={surface(bg)} className={`mx-auto flex w-full max-w-2xl flex-col justify-end pb-bar ${art.top ? '' : 'pt-sm'}`}>
        <img src={art.src} alt="" className={`w-full ${art.top ? 'grow object-cover' : ''}`} />
      </div>
    </section>
  )
}
