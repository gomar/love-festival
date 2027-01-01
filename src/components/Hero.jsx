import { Art } from '@/components/Art'
import { Band } from '@/components/Band'
import { Action } from '@/components/Action'
import { Badge, Lettering, Tape } from '@/components/Tape'

// Page header, below the top bar. hero: "love" is the giant home lettering, the rest share one layout.
export function Hero({ section, lang, content, children }) {
  const { bg, art, blocks } = section
  if (section.hero === 'love') {
    return (
      <Band as="header" bg={bg} pad="pt-[calc(theme(spacing.bar)+theme(spacing.md))] pb-xl" gap="gap-xl">
        <Lettering as="h1" label={section.title[lang]} top="LO" bottom="VE" tape="FESTIVAL" tilt={-3} gap={0.32} />
        <p className="whitespace-pre-line text-display font-extrabold">
          {section.headline[lang]}
          <br />
          <Tape className="mt-xs -rotate-[1.5deg] px-sm py-xs">{section.tape[lang]}</Tape>
        </p>
        <p>{section.text[lang]}</p>
      </Band>
    )
  }
  // A short title with someone pointing at it, cut by the block below and by the right edge of the phone.
  // All in %, so the finger stays level with the title at every width.
  if (art?.src) {
    return (
      <Band as="header" bg={bg} pad="pt-[calc(theme(spacing.bar)+theme(spacing.md))]">
        <div className="-mr-md flex justify-between">
          <h1 className="pt-[21%] text-giant font-extrabold">{section.title[lang]}</h1>
          <div className="w-[62%] self-end"><img src={art.src} alt="" className="w-[121%] max-w-none" /></div>
        </div>
      </Band>
    )
  }
  return (
    <Band as="header" bg={bg} pad={`pt-[calc(theme(spacing.bar)+theme(spacing.md))] ${blocks[0]?.bg === bg ? 'pb-0' : 'pb-xl'}`} gap="gap-lg">
      {art && <Art art={art} dark={bg === 'nuit'} height={section.artTall ? '28rem' : undefined} />}
      <h1 className={`font-extrabold ${section.longTitle ? 'text-giant-long' : 'text-giant'}`}>{section.title[lang]}</h1>
      {section.intro && <p className="whitespace-pre-line text-title font-extrabold">{section.intro[lang]}</p>}
      {section.badgeOnPage && <p><Badge bg={bg === 'creme' ? 'nuit' : 'creme'}>{section.badge[lang]}</Badge></p>}
      {section.actions?.map((action, i) => <Action key={i} action={action} lang={lang} content={content} />)}
      {children && <div className="pt-lg">{children}</div>}
    </Band>
  )
}
