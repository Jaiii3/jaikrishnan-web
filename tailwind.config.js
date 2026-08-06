/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: '#0B0E14',
        surface: '#12151F',
        border: '#1E2230',
        'text-primary': '#E7E9EE',
        'text-muted': '#9AA1B2',
        accent: {
          indigo: '#7C8BFF',
          cyan: '#22D3EE',
        },
        success: '#34D399',
        error: '#F87171',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #7C8BFF 0%, #22D3EE 100%)',
      },
    },
  },
  plugins: [],
}
