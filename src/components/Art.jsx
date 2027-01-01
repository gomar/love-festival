import { surface } from '@/theme'

// Illustration slot. `art` is a working title ("2. Voiture") until the drawing lands:
// put the file in public/art/ and write its name ("voiture.png") in the content instead.
export function Art({ art, dark, className = 'h-72' }) {
  if (/\.(png|jpe?g|webp|avif|svg)$/i.test(art))
    return <img src={`${import.meta.env.BASE_URL}art/${art}`} alt="" className={`w-full object-cover ${className}`} />
  return (
    <div aria-hidden="true" className={`grid place-items-center ${dark ? 'bg-creme/20' : 'bg-black/[0.14]'} ${className}`}>
      <span style={surface(dark ? 'nuit' : 'creme')} className="px-2.5 py-1 font-bold">{art}</span>
    </div>
  )
}
