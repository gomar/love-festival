import { COLORS } from './src/theme.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: COLORS,
      fontFamily: { sans: ['"Inter Variable"', 'system-ui', 'sans-serif'] },
      // Golden ratio scale from a 17px base: 17 → 28 → 45 → 72 (×1.618 each step).
      // The two big steps shrink on narrow phones; nothing goes below 17px.
      fontSize: {
        body: ['1.0625rem', { lineHeight: '1.45', letterSpacing: '-0.01em' }],
        title: ['1.75rem', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        display: ['clamp(2.25rem, 11.5vw, 2.8125rem)', { lineHeight: '1', letterSpacing: '-0.05em' }],
        giant: ['clamp(2.8125rem, 18vw, 4.5rem)', { lineHeight: '0.92', letterSpacing: '-0.06em' }],
      },
    },
  },
  plugins: [],
}
