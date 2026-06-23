/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#161616',
        paper: '#fbfaf7',
        moss: '#596e57',
        clay: '#b35c38',
        steel: '#486177',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(22, 22, 22, 0.08)',
      },
    },
  },
  plugins: [],
}
