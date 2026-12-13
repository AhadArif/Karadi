/** @type {import('tailwindcss').Config} */

/*
  Colours live in ONE place: the CSS variables at the top of src/style.css.
  Tailwind just reads them, so re-theming the whole site = editing those variables.
*/
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        cream: token('cream'),
        paper: token('paper'),
        ink: token('ink'),
        charcoal: token('charcoal'),
        clay: token('clay'),
        rust: token('rust'),
        moss: token('moss'),
        stone: token('stone'),
        body: token('body'),
        muted: token('muted'),
        bark: token('bark'),
        abyss: token('abyss'),
      },

      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Fraunces', 'serif'],
      },

      borderRadius: {
        editorial: '2rem',
        'editorial-lg': '2.5rem',
      },

      boxShadow: {
        editorial: '0 24px 70px rgba(27, 23, 18, .16)',
        'editorial-lg': '0 30px 100px rgba(0, 0, 0, .28)',
      },

      transitionTimingFunction: {
        editorial: 'cubic-bezier(.2, .7, .2, 1)',
      },
    },
  },

  plugins: [],
}
