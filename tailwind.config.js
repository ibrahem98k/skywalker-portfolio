/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#080808',
        surface: '#111111',
        border: '#1f1f1f',
        'text-primary': '#f0f0f0',
        'text-secondary': '#888888',
        'accent-red': '#6b2020',
        'accent-gold': '#b8a070',
      },
      fontSize: {
        display:  ['clamp(4rem, 8vw, 9rem)',   { lineHeight: '1' }],
        headline: ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1' }],
        title:    ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.2' }],
        body:     ['1rem',      { lineHeight: '1.6' }],
        caption:  ['0.875rem',  { lineHeight: '1.4' }],
      },
    },
  },
  plugins: [],
}
