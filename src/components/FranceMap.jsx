import france from '@/assets/france.svg'
import { COLORS } from '@/theme'
import { Tape } from '@/components/Tape'

// The outline is generic; what's on it (cities, the spot, positions) comes from the private content.
// Cities: x/y of the dot, `at` is where the name sits around it.
const AT = {
  left: { dx: -10, dy: 6, textAnchor: 'end' },
  right: { dx: 10, dy: 6, textAnchor: 'start' },
  top: { dx: 0, dy: -12, textAnchor: 'middle' },
}

export function FranceMap({ map: { spot, cities }, lang }) {
  return (
    <div role="img" aria-label={spot.alt[lang]} className="relative mx-auto w-full max-w-[30rem] overflow-hidden">
      <svg viewBox="0 0 390 420" className="block w-full">
        <image href={france} width="390" height="420" />
        <g fill={COLORS.nuit} fontSize="17" fontWeight="700" letterSpacing="-0.17">
          {cities.map((c) => (
            <g key={c.label}>
              <circle cx={c.x} cy={c.y} r="4" />
              <text x={c.x} y={c.y} {...AT[c.at]}>{c.label}</text>
            </g>
          ))}
        </g>
        <circle cx={spot.x} cy={spot.y} r="9" fill={COLORS.corail} />
      </svg>
      <Tape
        bg="corail"
        className="absolute -rotate-2 px-sm py-xs text-title font-extrabold"
        style={{ left: `${((spot.x + 18) / 390) * 100}%`, top: `${((spot.y + 3) / 420) * 100}%` }}
      >
        {spot.label[lang]}
      </Tape>
    </div>
  )
}
