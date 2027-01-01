import { surface } from '@/theme'
import { Action } from '@/components/Action'

// One color block. Every field is optional, the content decides what shows up.
export function Block({ block, page, sections, lang, contact }) {
  const act = { lang, contact }
  return (
    <section style={surface(block.bg)}>
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-[18px] py-14">
        {block.title && <h2 className="text-title font-extrabold text-balance">{block.title[lang]}</h2>}
        {block.text && <p>{block.text[lang]}</p>}
        {block.note && (
          <p><span className="tape inline-block bg-aqua px-3 py-1 font-bold">{block.note[lang]}</span></p>
        )}

        {block.cards?.map((card, i) => (
          <article key={i} className="flex flex-col gap-3 border-t-2 border-current pt-5">
            <h3 className="text-title font-extrabold">{card.title[lang]}</h3>
            <p>{card.text[lang]}</p>
            <Action action={card.cta} {...act} />
          </article>
        ))}

        {block.faq?.map((item) => (
          <details key={item.id} id={`${page}/${item.id}`} className="group scroll-mt-4 border-t-2 border-current">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-title font-extrabold">
              {item.q[lang]}
              <span aria-hidden="true" className="group-open:hidden">+</span>
              <span aria-hidden="true" className="hidden group-open:inline">–</span>
            </summary>
            <div className="flex flex-col gap-3 pb-6">
              <p>{item.a[lang]}</p>
              {item.cta && <Action action={item.cta} {...act} />}
              {item.link && <Action action={item.link} plain {...act} />}
            </div>
          </details>
        ))}

        {block.list && (
          <ul>
            {sections.filter((s) => block.list.includes(s.id)).map((s) => (
              <li key={s.id} className="border-t-2 border-current">
                <a href={`#${s.id}`} className="flex items-center justify-between gap-4 py-5 text-title font-extrabold">
                  {s.label[lang]} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {block.cta && <Action action={block.cta} {...act} />}
        {block.link && <p><Action action={block.link} plain {...act} /></p>}
      </div>
    </section>
  )
}
