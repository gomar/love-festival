import { surface } from '@/theme'
import { Action } from '@/components/Action'
import { Art } from '@/components/Art'
import { FranceMap } from '@/components/FranceMap'
import { Arrow } from '@/components/icons'
import { Lettering, Tape } from '@/components/Tape'

// One color block. Every field is optional, the content decides what shows up.
// `joined`: the block above has the same color, so they read as one.
export function Block({ block, joined, page, lang, content }) {
  const act = { lang, content }
  if (block.map) return <section style={surface(block.bg)}><FranceMap map={block.map} lang={lang} /></section>

  const pad = block.art ? 'pt-[18px]' : block.step || block.faq ? 'py-10' : joined ? 'pb-12 pt-2' : 'py-12'
  return (
    <section style={surface(block.bg)} className="last:flex-1">
      <div className={`mx-auto flex max-w-2xl flex-col px-[18px] ${block.step ? 'gap-5' : block.letters ? 'gap-7' : 'gap-4'} ${pad}`}>
        {block.art && <Art art={block.art} />}

        {block.letters && (
          <Lettering
            label={`${block.letters.tape[lang]} ${block.letters.top[lang]}${block.letters.bottom[lang]}`}
            top={block.letters.top[lang]}
            bottom={block.letters.bottom[lang]}
            tape={block.letters.tape[lang]}
            tilt={block.letters.tilt}
          />
        )}

        {block.step ? (
          <div className="flex items-center gap-3.5">
            <span aria-hidden="true" className="w-11 shrink-0 text-center text-giant font-extrabold">{block.step}</span>
            <div className="flex flex-col gap-0.5">
              <h2 className="text-title font-extrabold">{block.title[lang]}</h2>
              <p>{block.text[lang]}</p>
            </div>
          </div>
        ) : (
          <>
            {block.title && <h2 className={`font-extrabold ${block.big ? 'text-display' : 'text-title'}`}>{block.title[lang]}</h2>}
            {block.text && <p>{block.text[lang]}</p>}
          </>
        )}
        {block.note && <p className="font-bold">{block.note[lang]}</p>}

        {block.items && (
          <div className={`flex flex-col ${block.items[0].tape ? 'gap-8' : 'gap-6'}`}>
            {block.items.map((item, i) => (
              <div key={i} className="flex flex-col gap-2.5">
                {item.tape && (
                  <h2 className="text-display font-extrabold"><Tape bg={item.tapeBg} className="px-3 py-1">{item.tape[lang]}</Tape></h2>
                )}
                <h3 className="text-title font-extrabold">{item.title[lang]}</h3>
                <p>{item.text[lang]}</p>
                {item.ctas && (
                  <div className={`flex flex-col gap-3 ${item.ctas.length > 1 ? 'pt-2' : ''}`}>
                    {item.ctas.map((cta, j) => <Action key={j} action={cta} {...act} />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {block.cards?.map((card, i) => (
          <article key={i} className="flex flex-col gap-3 border-t-2 border-current pb-2 pt-[22px]">
            <h3 className="text-title font-extrabold">{card.title[lang]}</h3>
            <p>{card.text[lang]}</p>
            {card.ctas.map((cta, j) => <Action key={j} action={cta} {...act} />)}
          </article>
        ))}

        {block.faq && (
          <div>
            {block.faq.map((item, i) => (
              <details key={item.id} id={`${page}/${item.id}`} open={i === 0} className="group scroll-mt-4 border-t-2 border-current">
                <summary className="flex cursor-pointer items-center justify-between gap-3 py-5 text-title font-extrabold group-open:pb-4">
                  {item.q[lang]}
                  <span aria-hidden="true" className="group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden group-open:inline">–</span>
                </summary>
                <div className="flex flex-col gap-4 pb-7">
                  <p>{item.a[lang]}</p>
                  {item.cta && <Action action={item.cta} {...act} />}
                </div>
              </details>
            ))}
          </div>
        )}

        {block.list && (
          <ul>
            {content.sections.filter((s) => block.list.includes(s.id)).map((s) => (
              <li key={s.id} className="border-t-2 border-current">
                <a href={`#${s.id}`} className="flex items-center gap-3 py-5 text-title font-extrabold">
                  {s.label[lang]}
                  {s.badge && <Tape bg="aqua" className="px-2 py-0.5 text-body font-bold leading-[25px] -my-1">{s.badge[lang]}</Tape>}
                  <span className="ml-auto"><Arrow /></span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {block.cta && <Action action={block.cta} {...act} />}
      </div>
    </section>
  )
}
