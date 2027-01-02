import { Drawing } from '@/components/Art'
import { Band } from '@/components/Band'
import { Entry } from '@/components/Entry'
import { Faq } from '@/components/Faq'
import { FranceMap } from '@/components/FranceMap'
import { Go } from '@/components/icons'
import { Badge, Lettering } from '@/components/Tape'
import { surface } from '@/theme'

// One color block. Every field is optional, the content decides what shows up.
// `joined`: the block above has the same color, so they read as one. `above`: the color above, page header included.
export function Block({ block, joined, above, page, hash, step, lang, content }) {
  const act = { lang, content }
  if (block.map) return <section style={surface(block.bg)}><FranceMap map={block.map} lang={lang} /></section>
  if (block.art) return <Drawing art={block.art} bg={block.bg} joined={above === block.bg} />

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

  // A faq starts right at the edge: its first line is the separation. A list fills its block.
  const pad = block.list ? '' : joined || block.faq ? 'pb-xl' : undefined
  const hasEntry = block.title || block.text
  return (
    <Band bg={block.bg} pad={pad} gap={block.ruled || block.letters ? 'gap-lg' : block.items ? 'gap-xl' : 'gap-md'}>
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

      {/* No line under photos: their edge already separates. */}
      {block.items?.map((item, i) => (
        <Entry key={i} item={item} as={block.title ? 'h3' : 'h2'} className={block.ruled && (i || hasEntry) ? `pt-lg ${block.items[i - 1]?.photos ? '' : 'border-t border-current'}` : ''} {...act} />
      ))}

      {block.faq && <Faq items={block.faq} page={page} hash={hash} step={step} {...act} />}

      {block.list && (
        <ul className="divide-y divide-current">
          {content.sections.filter((s) => block.list.includes(s.id)).map((s) => (
            <li key={s.id}>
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
