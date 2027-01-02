import { Back, Next } from '@/components/icons'

// Footer: the page before and the one after, in the order of the menu. Nothing on pages that are not in it.
export function PageLinks({ sections, section, ui, lang }) {
  const menu = sections.filter((s) => !s.hidden)
  const i = menu.indexOf(section)
  if (i < 0) return null
  const prev = menu[i - 1]
  const next = menu[i + 1]
  const link = 'flex min-h-tap items-center gap-sm font-bold leading-tight'
  return (
    <nav aria-label={ui.pages} className="contents">
      {prev && <a href={`#${prev.id}`} className={`col-start-1 row-start-1 justify-self-start ${link}`}><Back size={18} /><span className="sr-only">{ui.prev}</span>{prev.label[lang]}</a>}
      {next && <a href={`#${next.id}`} className={`col-start-3 row-start-1 justify-self-end text-right ${link}`}><span className="sr-only">{ui.next}</span>{next.label[lang]}<Next size={18} /></a>}
    </nav>
  )
}
