// Strokes from Figma. Decorative: the text or aria-label next to them carries the meaning.
const icon = (size, strokeWidth, d) => function Icon() {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth={strokeWidth} className="shrink-0">
      <path d={d} />
    </svg>
  )
}

export const Arrow = icon(26, 3.5, 'M3 13h19M13.5 4l9 9-9 9')
export const Back = icon(22, 3, 'M21 11H3M10.5 3l-8 8 8 8')
export const Burger = icon(28, 3, 'M0 10h28M0 18h28')
export const Cross = icon(24, 3, 'M3 3l18 18M21 3L3 21')
