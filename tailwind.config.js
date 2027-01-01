import { COLORS } from './src/theme.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: COLORS,
      fontFamily: { sans: ['"Inter Variable"', 'system-ui', 'sans-serif'] },
      // Sizes from Figma (v3). The two big steps shrink on phones narrower than 390px.
      fontSize: {
        body: ['1.0625rem', { lineHeight: '1.45', letterSpacing: '-0.01em' }],
        label: ['1.1875rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        title: ['1.75rem', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        display: ['min(11.54vw, 2.8125rem)', { lineHeight: '1', letterSpacing: '-0.05em' }],
        giant: ['min(17.95vw, 4.375rem)', { lineHeight: '0.92', letterSpacing: '-0.05em' }],
      },
    },
  },
  plugins: [],
}
