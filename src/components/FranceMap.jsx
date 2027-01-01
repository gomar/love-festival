import france from '@/assets/france.svg'
import { COLORS } from '@/theme'
import { Tape } from '@/components/Tape'

// Chalk map. The outline is generic; what's on it (labels, positions) comes from the private content.
const CHALK = 'M14.9 8.6L12.2 12.2L8.4 14.4L4.3 15.9L-0.0 17.2L-3.9 16.0M-3.9 16.0L-4.2 15.9L-4.7 15.7M-3.9 16.0L-0.0 16.3L4.1 15.5L7.5 13.8M-3.9 16.0L-4.3 15.9L-4.7 15.7M-4.7 15.7L-8.5 14.6L-12.1 12.1L-14.8 8.6L-15.6 4.9M-4.7 15.7L-8.1 14.1M-15.6 4.9L-15.8 4.2L-16.0 3.2M-15.6 4.9L-13.7 7.9M-15.6 4.9L-16.0 4.3V3.2M-16.0 3.2L-16.7 0.0L-16.4 -4.4L-14.2 -8.2L-11.9 -11.9L-8.4 -14.6L-4.3 -16.0L-0.0 -17.1L4.4 -16.4L7.8 -14.4M-16.0 3.2V0.0L-15.6 -4.1L-13.5 -7.8L-11.7 -11.7L-8.2 -14.1L-4.1 -15.1L-0.0 -15.7L4.1 -15.6L7.8 -14.4M7.8 -14.4L8.2 -14.2L8.8 -13.8M7.8 -14.4L8.3 -14.3L8.8 -13.8M8.8 -13.8L12.0 -12.0L14.4 -8.3L15.9 -4.3L16.6 -0.2M8.8 -13.8L11.6 -11.6L13.6 -7.9L15.3 -4.1M15.7 0.1L15.6 4.2L14.4 8.3L11.6 11.6L8.1 13.5M8.1 13.5L7.9 13.6L7.5 13.8M8.1 13.5L10.6 10.6L13.4 7.7L14.5 3.9L15.6 0.1M8.1 13.5L7.9 13.7L7.5 13.8M7.5 13.8L3.9 14.7L-0.0 15.6L-3.1 14.7M-3.1 14.7L-3.9 14.4L-4.3 14.4M-3.1 14.7L-0.0 15.0L3.8 14.2L7.2 12.6L10.4 10.4L12.5 7.2L13.8 3.7L14.8 0.0M-3.1 14.7L-3.9 14.6L-4.3 14.4M-4.3 14.4L-7.9 13.7L-10.9 10.9L-13.6 7.9L-14.4 3.9L-15.1 0.0L-15.1 -4.0L-12.9 -7.4L-10.9 -10.9L-8.2 -12.5M-4.3 14.4L-7.2 12.5L-10.6 10.6L-12.9 7.4L-13.8 3.7L-14.1 0.0V-3.8L-12.7 -7.4L-10.5 -10.5L-8.2 -12.5M-8.2 -12.5L-7.5 -12.9L-5.0 -14.1M-8.2 -12.5L-7.6 -13.1L-5.0 -14.1M-5.0 -14.1L-3.9 -14.6L-0.0 -15.3L1.5 -15.0M-5.0 -14.1L-3.9 -14.6L-0.0 -15.1L1.5 -15.0M1.5 -15.0L3.9 -14.4L7.6 -13.1M1.5 -15.0L3.9 -14.6M13.2 -7.6L15.1 -4.0L15.2 0.0M10.5 -10.5L12.6 -7.3L14.3 -3.9M13.0 3.5L11.9 6.9M7.0 12.1L3.5 13.0L-0.0 13.9L-3.6 13.4L-6.9 12.0M-12.2 7.0L-13.0 3.5L-13.4 0.0L-13.9 -3.7L-12.0 -6.2M-12.0 -6.2L-11.7 -6.7M-12.0 -6.2L-12.9 -3.4L-13.3 0.0L-12.9 3.5L-11.0 6.4L-9.2 9.2L-6.8 11.8L-3.4 12.5L-0.0 12.9L3.4 12.9L6.7 11.6L9.2 9.2L11.4 6.6M-12.0 -6.2L-11.9 -6.9M14.2 0.1L13.7 -3.6L11.6 -6.7L9.6 -9.6L7.0 -12.1L3.6 -13.7L-0.0 -14.2L-3.7 -13.9L-7.1 -12.4M9.6 -9.6L6.6 -11.4L3.3 -12.4L-0.0 -13.2L-3.3 -12.4L-6.7 -11.6M9.6 -9.6L11.1 -6.4L12.7 -3.4L13.7 0.1'

export function FranceMap({ map: { spot, cities }, lang }) {
  const label = spot.label[lang]
  return (
    <div role="img" aria-label={label} className="relative mx-auto w-full max-w-[30rem] overflow-hidden">
      <svg viewBox="0 0 390 420" className="block w-full">
        <image href={france} width="390" height="420" />
        <g fill={COLORS.nuit} fontSize="17" fontWeight="700" letterSpacing="-0.17" textAnchor="end">
          {cities.map((c) => (
            <g key={c.label}>
              <circle cx={c.x} cy={c.y} r="4.5" />
              <text x={c.x - 10} y={c.y + 6}>{c.label}</text>
            </g>
          ))}
        </g>
        <g transform={`translate(${spot.x} ${spot.y})`}>
          <path d={CHALK} fill="none" stroke={COLORS.corail} strokeWidth="1.3" strokeLinecap="round" />
          <circle r="9" fill={COLORS.corail} />
        </g>
      </svg>
      <Tape
        className="absolute -translate-y-1/2 -rotate-2 px-2.5 py-1 text-title font-extrabold"
        style={{ left: `${((spot.x + 27) / 390) * 100}%`, top: `${(spot.y / 420) * 100}%` }}
      >
        {label}
      </Tape>
    </div>
  )
}
