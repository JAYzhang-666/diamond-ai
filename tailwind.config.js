/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'diamond-gold': '#D4AF37',
        'diamond-amber': '#FFB347',
        'diamond-ice': '#4FC3F7',
        'status-green': '#00E676',
        'status-red': '#FF5252',
        'surface-dark': '#0A0E14',
        'surface-panel': '#131820',
        'surface-border': '#1E2836',
        'text-primary': '#E0E6ED',
        'text-secondary': '#8B95A5',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
