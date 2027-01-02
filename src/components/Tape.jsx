import { COLORS, surface } from '@/theme'

// Flat painter's tape: highlights words only, never buttons or icons.
export function Tape({ bg = 'nuit', className = 'px-sm py-xs', style, children }) {
  return <span style={{ ...surface(bg), ...style }} className={`inline-block ${className}`}>{children}</span>
}

// The small one next to a title: "en mai".
export function Badge({ bg = 'aqua', children }) {
  return <Tape bg={bg} className="shrink-0 px-sm py-xs text-body font-bold leading-tight">{children}</Tape>
}

// The logo on one line, 24px high. Same colors as the giant one: LOVE in creme on corail and nuit.
export function Logo({ bg }) {
  return (
    <span className="flex items-center gap-[3px] text-[1.6rem] font-extrabold leading-none tracking-[-0.06em]" style={{ color: bg === 'corail' || bg === 'nuit' ? COLORS.creme : COLORS.nuit }}>
      LOVE{' '}
      <Tape bg={bg === 'nuit' ? 'corail' : 'nuit'} className="px-[0.25em] py-[0.12em] tracking-normal" style={{ fontSize: '0.58em', rotate: '-4deg' }}>FESTIVAL</Tape>
    </span>
  )
}

// Two rows of giant letters with a strip of tape across. Everything scales with the letters.
export function Lettering({ as: Tag = 'h2', label, top, bottom, tape, tilt, gap = 0.27 }) {
  const wide = Math.max(top.length, bottom.length) > 2
  const size = wide ? 'min(42.56vw, 15rem)' : 'min(55.9vw, 20rem)'
  return (
    <Tag aria-label={label} className="text-center font-extrabold leading-[0.78] tracking-[-0.06em]" style={{ fontSize: size, color: COLORS.creme }}>
      <span aria-hidden="true" className="relative flex flex-col" style={{ gap: `${gap}em` }}>
        <span>{top}</span>
        <span>{bottom}</span>
        <span className="absolute inset-0 grid place-items-center">
          <Tape className="px-[0.3em] py-[0.14em] leading-none tracking-normal" style={{ fontSize: wide ? '0.301em' : '0.271em', rotate: `${tilt}deg` }}>
            {tape}
          </Tape>
        </span>
      </span>
    </Tag>
  )
}
