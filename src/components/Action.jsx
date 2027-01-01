// A link from the content: "#page", "#page/question", "https://…" or "contact".
// An empty destination is a placeholder: shown, but not clickable.
export function Action({ action, lang, contact, plain }) {
  const href = action.to === 'contact' ? contact : action.to
  const external = href?.startsWith('http')
  const className = plain
    ? 'inline-block py-2 font-bold underline underline-offset-4'
    : 'flex min-h-16 items-center justify-between gap-4 bg-nuit px-5 py-3 font-bold text-creme'
  return (
    <a
      href={href || undefined}
      aria-disabled={href ? undefined : true}
      className={`${className} ${href ? '' : 'opacity-60'}`}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
    >
      {action.label[lang]}
      {!plain && <span aria-hidden="true">→</span>}
    </a>
  )
}
