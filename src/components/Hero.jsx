import { surface } from '@/theme'
import { Art } from '@/components/Art'
import { Action } from '@/components/Action'
import { Lettering, Tape } from '@/components/Tape'

// Page header. hero: "love" is the giant home lettering, the rest share one layout.
export function Hero({ section, lang, content, children }) {
  const { bg, art, blocks } = section
  // Same color right below: no double padding. Illustrated pages breathe a little more.
  const bottom = blocks[0]?.bg === bg ? 'pb-0' : art && section.intro ? 'pb-12' : 'pb-10'
  return (
    <header style={surface(bg)} className="last:flex-1">
      {section.hero === 'love' ? (
        <div className="mx-auto flex max-w-2xl flex-col gap-16 px-[18px] pb-12 pt-20">
          <Lettering as="h1" label={section.title[lang]} top="LO" bottom="VE" tape="FESTIVAL" tilt={-3} gap={0.32} />
          <p className="whitespace-pre-line text-display font-extrabold">
            {section.headline[lang]}
            <br />
            <Tape className="mt-[5px] -rotate-[1.5deg] px-3 py-[3px]">{section.tape[lang]}</Tape>
          </p>
          <p>{section.text[lang]}</p>
        </div>
      ) : (
        <div className={`mx-auto flex max-w-2xl flex-col px-[18px] pt-20 ${!art && blocks.length ? 'gap-4' : 'gap-5'} ${bottom}`}>
          {art && <Art art={art} dark={bg === 'nuit'} className={section.artTall ? 'h-[28.125rem]' : undefined} />}
          <h1 className="text-giant font-extrabold">{section.title[lang]}</h1>
          {section.intro && <p className="whitespace-pre-line text-title font-extrabold">{section.intro[lang]}</p>}
          {section.tag && <p><Tape bg={bg === 'creme' ? 'nuit' : 'creme'} className="px-2.5 py-1 font-bold">{section.tag[lang]}</Tape></p>}
          {section.cta && <div className="pt-2"><Action action={section.cta} lang={lang} content={content} /></div>}
          {children}
        </div>
      )}
    </header>
  )
}
