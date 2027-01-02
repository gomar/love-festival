import { surface } from '@/theme'

// A drawing cut by its frame (shoulders, legs): full width on a phone, never wider than the text on a computer.
// It rests on the block below, or on the footer when it is last. `joined`: the color above is the same,
// so it keeps its distance from the text. Otherwise it fills its color block up to the top.
// `whole` is for a drawing that only touches the right edge: on wide screens it stays entire, on the right,
// and it rests on the bottom of the page (no footer there).
export function Drawing({ art, bg, joined }) {
  return (
    <section style={surface(bg)} className={`flex items-end last:flex-1 ${joined ? 'pt-lg' : 'pt-sm'} ${art.whole ? '' : 'last:pb-bar'}`}>
      <img src={art.src} alt="" className={`w-full ${art.whole ? 'max-h-[85dvh] object-contain object-right-bottom' : 'mx-auto max-w-2xl'}`} />
    </section>
  )
}
