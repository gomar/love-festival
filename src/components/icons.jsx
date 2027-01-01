// From Figma. Decorative: the text or aria-label next to them carries the meaning.
const icon = (box, strokeWidth, d, cap = 'round') => function Icon({ size = box }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${box} ${box}`} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap={cap} strokeLinejoin={cap === 'round' ? 'round' : 'miter'} className="shrink-0">
      <path d={d} />
    </svg>
  )
}

// Moving around the site
export const Back = icon(22, 3, 'M21 11H3M10.5 3l-8 8 8 8', 'butt')
export const Go = icon(22, 3, 'M5 17L16.5 5.5M16.5 15V5.5H7', 'square')
export const Burger = icon(28, 3, 'M0 10h28M0 18h28', 'butt')
export const Cross = icon(28, 3, 'M5 5l18 18M23 5L5 23', 'butt')

// Doing something
export const Enter = icon(24, 2.5, 'M4 12h16M13.5 18.5L20 12l-6.5-6.5')
export const Send = icon(24, 2, 'M21 3l-7 18-3.5-7.5L3 10l18-7z')
export const Calendar = icon(24, 2, 'M4 11h16M8.5 3v3M15.5 3v3M4 6h16v14.5H4V6z')
export const Pin = icon(24, 2, 'M12 21.5s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z')
export const Moon = icon(24, 2, 'M20 14.5A8.5 8.5 0 1 1 9.5 4 7.425 7.425 0 0 0 20 14.5z')
export const Minus = icon(16, 2, 'M2 8h12')
export const Plus = icon(16, 2, 'M2 8h12M8 2v12')

export const Heart = icon(22, 2, 'M11 18.8C5 14.7 2.75 11.5 2.75 8.25A4.4 4.4 0 0 1 11 6.4a4.4 4.4 0 0 1 8.25 1.85c0 3.25-2.25 6.45-8.25 10.55z')
export const Pause = icon(16, 2, 'M5 3v10M11 3v10')
export const Play = icon(16, 2, 'M4 3l9 5-9 5z')
