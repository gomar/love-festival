import { surface } from '@/theme'
import { Art } from '@/components/Art'

// Page header. hero: "love" is the giant home lettering, the rest share one layout.
export function Hero({ section, lang }) {
  const love = section.hero === 'love'
  return (
    <header style={surface(section.bg)}>
      <div className="mx-auto flex max-w-2xl flex-col gap-5 px-[18px] pb-12 pt-20">
        {love ? (
          <h1 aria-label={section.title[lang]} className="text-creme">
            <span aria-hidden="true" className="block text-center text-[min(56vw,20rem)] font-extrabold leading-[0.78] tracking-[-0.06em]">
              LO
              <span className="tape relative z-10 mx-auto my-[-0.06em] block w-fit -rotate-3 bg-nuit px-[0.3em] py-[0.15em] text-[0.27em] leading-none tracking-normal">
                FESTIVAL
              </span>
              VE
            </span>
          </h1>
        ) : (
          <>
            <Art label={section.art} />
            <h1 className="text-giant font-extrabold text-balance">{section.title[lang]}</h1>
          </>
        )}
        {section.intro && <p className="text-title font-extrabold text-balance">{section.intro[lang]}</p>}
        {section.text && <p className={love ? 'font-bold' : ''}>{section.text[lang]}</p>}
        {love && <Art label={section.art} />}
      </div>
    </header>
  )
}
