/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#202b25',
        forest: '#285d46',
        paper: '#f6f7f2',
        muted: '#748078',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px rgba(32, 43, 37, 0.06)',
      },
    },
  },
  plugins: [],
}
