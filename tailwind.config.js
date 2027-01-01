import { COLORS } from './src/theme.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // The only spaces and sizes of the site. Tailwind's own scale is off on purpose:
    // a class like `p-5` does nothing, so nobody can improvise a new gap.
    spacing: {
      0: '0px',
      xs: '4px', // inside tape
      sm: '8px', // things that touch: icon and text, label and field, choices
      md: '16px', // things in the same group, and the page margin
      lg: '24px', // between groups, and on each side of a line
      xl: '48px', // top and bottom of a color block
      // Sizes
      tap: '44px', // smallest thing a finger hits
      control: '60px', // buttons, fields, choices
      bar: '64px', // top bar and footer
    },
    borderWidth: { 0: '0px', thin: '1.5px', DEFAULT: '2px', thick: '4px' },
    borderRadius: { none: '0px', DEFAULT: '2px', full: '9999px' },
    extend: {
      colors: COLORS,
      fontFamily: { sans: ['"Inter Variable"', 'system-ui', 'sans-serif'] },
      // Sizes from Figma. The big steps shrink on phones narrower than 390px.
      fontSize: {
        body: ['1.0625rem', { lineHeight: '1.45', letterSpacing: '-0.01em' }],
        label: ['1.1875rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        title: ['1.75rem', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        display: ['min(11.54vw, 2.8125rem)', { lineHeight: '1', letterSpacing: '-0.05em' }],
        giant: ['min(17.95vw, 4.375rem)', { lineHeight: '0.92', letterSpacing: '-0.05em' }],
        'giant-long': ['min(16.41vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.05em' }], // one long word
      },
    },
  },
  plugins: [],
}
