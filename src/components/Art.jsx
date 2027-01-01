import { surface } from '@/theme'

// Illustration slot. `art` is a working title ("2. Voiture") until the drawing lands:
// put the file in public/art/ and write its name ("voiture.png") in the content instead.
export function Art({ art, dark, height = '18rem' }) {
  if (/\.(png|jpe?g|webp|avif|svg)$/i.test(art))
    return <img src={`${import.meta.env.BASE_URL}art/${art}`} alt="" style={{ height }} className="w-full object-cover" />
  return (
    <div aria-hidden="true" style={{ height }} className={`grid place-items-center ${dark ? 'bg-creme/20' : 'bg-black/[0.14]'}`}>
      <span style={surface(dark ? 'nuit' : 'creme')} className="px-sm py-xs font-bold">{art}</span>
    </div>
  )
}
