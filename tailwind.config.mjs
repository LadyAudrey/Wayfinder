/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f1f5f1',
          100: '#dde7de',
          200: '#b8ccbb',
          300: '#8aae90',
          400: '#5e8e67',
          500: '#446e4d',
          600: '#34563c',
          700: '#2a4530',
          800: '#1f3527',
          900: '#15241b',
          950: '#0c150f',
        },
        copper: {
          50:  '#fbf3ec',
          100: '#f4e0cf',
          200: '#e8bd9b',
          300: '#d8966a',
          400: '#c9784a',
          500: '#b87333',
          600: '#9a5a26',
          700: '#7a451f',
          800: '#5a321a',
          900: '#3d2113',
          950: '#231209',
        },
        parchment: {
          50:  '#faf7f0',
          100: '#f4eedf',
          200: '#e9dfc4',
          300: '#dccba0',
          400: '#cbb479',
          500: '#b89e5b',
          600: '#9a8249',
          700: '#76633a',
          800: '#544830',
          900: '#332b1d',
          950: '#1c1810',
        },
        ink: {
          DEFAULT: '#2a2a26',
          soft: '#4a4a44',
          mute: '#7a7a72',
        },
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        wider: '0.08em',
        widest: '0.18em',
      },
    },
  },
  plugins: [],
};
