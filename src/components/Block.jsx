import { Art } from '@/components/Art'
import { Band } from '@/components/Band'
import { Entry } from '@/components/Entry'
import { FranceMap } from '@/components/FranceMap'
import { Go } from '@/components/icons'
import { Badge, Lettering } from '@/components/Tape'
import { surface } from '@/theme'

// One color block. Every field is optional, the content decides what shows up.
// `joined`: the block above has the same color, so they read as one.
export function Block({ block, joined, page, lang, content }) {
  const act = { lang, content }
  if (block.map) return <section style={surface(block.bg)}><FranceMap map={block.map} lang={lang} /></section>
  if (block.art) return <Band bg={block.bg} pad="pt-md"><Art art={block.art} /></Band>

  // The whole numbered block is clickable, not only its link.
  if (block.step) {
    return (
      <Band bg={block.bg}>
        <div className="flex gap-md">
          <span aria-hidden="true" className="w-tap shrink-0 text-center text-giant font-extrabold">{block.step}</span>
          <Entry item={block} as="h2" stretch {...act} />
        </div>
      </Band>
    )
  }

  const hasEntry = block.title || block.text
  return (
    <Band bg={block.bg} pad={joined ? 'pb-xl' : undefined} gap={block.ruled || block.letters ? 'gap-lg' : block.items ? 'gap-xl' : 'gap-md'}>
      {block.letters && (
        <Lettering
          label={`${block.letters.tape[lang]} ${block.letters.top[lang]}${block.letters.bottom[lang]}`}
          top={block.letters.top[lang]}
          bottom={block.letters.bottom[lang]}
          tape={block.letters.tape[lang]}
          tilt={block.letters.tilt}
        />
      )}

      {hasEntry && <Entry item={block} as="h2" big={block.big} {...act} />}

      {block.items?.map((item, i) => (
        <Entry key={i} item={item} as={block.title ? 'h3' : 'h2'} className={block.ruled && (i || hasEntry) ? 'border-t border-current pt-lg' : ''} {...act} />
      ))}

      {block.faq && (
        <div className="-mb-lg">
          {block.faq.map((item, i) => (
            <details key={item.id} id={`${page}/${item.id}`} open={i === 0} className="group scroll-mt-md border-t border-current">
              <summary className="flex cursor-pointer items-center justify-between gap-md py-lg text-title font-extrabold group-open:pb-md">
                {item.q[lang]}
                <span aria-hidden="true" className="group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden group-open:inline">–</span>
              </summary>
              <Entry item={item} className="pb-lg" {...act} />
            </details>
          ))}
        </div>
      )}

      {block.list && (
        <ul className="border-b border-current">
          {content.sections.filter((s) => block.list.includes(s.id)).map((s) => (
            <li key={s.id} className="border-t border-current">
              <a href={`#${s.id}`} className="flex items-center gap-sm py-lg text-title font-extrabold">
                {s.label[lang]}
                {s.badge && <span className="-my-xs flex"><Badge>{s.badge[lang]}</Badge></span>}
                <span className="ml-auto"><Go size={28} /></span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Band>
  )
}
