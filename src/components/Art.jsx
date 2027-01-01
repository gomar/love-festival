import { surface } from '@/theme'

// A drawing cut by its frame (shoulders, legs), last on its page.
// Full width, and on wide screens it keeps the top and loses the bottom.
// `whole` is for a drawing that only touches the right edge: on wide screens it stays entire, on the right.
// That one follows a text, so it keeps its distance, and it rests on the bottom of the page (no footer there).
// The other one fills its color block up to the top, and rests on the footer.
export function Drawing({ art, bg }) {
  return (
    <section style={surface(bg)} className={`flex flex-1 items-end ${art.whole ? 'pt-lg' : 'pt-sm pb-bar'}`}>
      <img src={art.src} alt="" className={`max-h-[85dvh] w-full ${art.whole ? 'object-contain object-right-bottom' : 'object-cover object-top'}`} />
    </section>
  )
}
