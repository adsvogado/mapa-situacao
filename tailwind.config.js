/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3D2B1F',
        accent: '#B07D5A',
        background: '#F5EDE4',
        surface: '#EBD9C8',
        text: '#2C1A10',
        muted: '#9E7E6A',
        warm: '#FDFAF7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '16px',
        pill: '100px',
      },
      maxWidth: {
        prose: '62ch',
      },
      letterSpacing: {
        tightish: '-0.015em',
      },
    },
  },
  plugins: [],
}
