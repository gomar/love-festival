// Something happens: send, add, open another app or site. An icon says what.
// Outline by default; solid only for THE gesture of the screen (enter, send).
export function Pill({ as: Tag = 'a', solid, icon: Icon, iconAfter, children, ...props }) {
  return (
    <Tag
      {...props}
      className={`flex min-h-control w-full items-center justify-center gap-sm rounded-full border border-nuit px-md text-center text-label font-extrabold disabled:opacity-60 ${
        solid ? 'bg-nuit text-creme' : 'text-nuit'
      } ${iconAfter ? 'flex-row-reverse' : ''}`}
    >
      {Icon && <Icon />}
      {children}
    </Tag>
  )
}
