import { Arrow } from '@/components/icons'

// The one button. Outline everywhere; solid only to validate (enter, send).
export function Pill({ as: Tag = 'a', solid, children, ...props }) {
  return (
    <Tag
      {...props}
      className={`flex min-h-16 w-full items-center justify-between gap-3 rounded-[2rem] py-2 pr-2 text-left text-label font-extrabold disabled:opacity-60 ${
        solid ? 'bg-nuit pl-[26px] text-creme' : 'border-[2.5px] border-nuit py-[5.5px] pl-[26px] text-nuit'
      }`}
    >
      {children}
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${solid ? 'bg-creme text-nuit' : 'bg-nuit text-creme'}`}>
        <Arrow />
      </span>
    </Tag>
  )
}
