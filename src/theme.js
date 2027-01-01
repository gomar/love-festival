// Single source for colors: Tailwind classes, page backgrounds and the browser bar.
// Values come from the Figma variables.
export const COLORS = {
  aqua: '#12c6d3',
  orange: '#ff9d1e',
  corail: '#ff3b47',
  creme: '#fff3dd',
  nuit: '#050b1f',
  erreur: '#d0101f', // corail, darker: only for error text on creme (contrast 5)
}

// Text is always nuit, except on nuit.
export const surface = (bg) => ({
  background: COLORS[bg],
  color: bg === 'nuit' ? COLORS.creme : COLORS.nuit,
})
