import { surface } from '@/theme'

// A drawing cut by its frame (shoulders, legs), last on its page: it rests on the footer line.
// Full width, and on wide screens it keeps the top and loses the bottom.
// `whole` is for a drawing that only touches the right edge: on wide screens it stays entire, on the right.
// That one follows a text, so it keeps its distance. The other one fills its color block up to the top.
export function Drawing({ art, bg }) {
  return (
    <section style={surface(bg)} className={`flex flex-1 items-end pb-bar ${art.whole ? 'pt-lg' : 'pt-sm'}`}>
      <img src={art.src} alt="" className={`max-h-[85dvh] w-full ${art.whole ? 'object-contain object-right-bottom' : 'object-cover object-top'}`} />
    </section>
  )
}
