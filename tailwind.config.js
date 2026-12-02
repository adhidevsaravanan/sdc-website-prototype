/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        condensed: ['Bebas Neue', 'Impact', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
        handAlt: ['Gochi Hand', 'cursive'],
        pixel: ['Pixelify Sans', 'monospace'],
        mono: ['Space Mono', 'monospace'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--ink-muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-ink': 'rgb(var(--accent-ink) / <alpha-value>)',
        pink: 'rgb(var(--pink) / <alpha-value>)',
        lime: 'rgb(var(--lime) / <alpha-value>)',
        purple: 'rgb(var(--purple) / <alpha-value>)',
        orange: 'rgb(var(--orange) / <alpha-value>)',
        brand: {
          text: 'rgb(var(--brand-text) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
}
