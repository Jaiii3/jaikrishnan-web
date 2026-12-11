import { palette } from './src/theme/tokens.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: palette.paper, deep: palette.paperDeep, card: palette.paperCard },
        ink: { DEFAULT: palette.ink, muted: palette.inkMuted },
        canvas: palette.black,
        surface: { DEFAULT: palette.surface, raised: palette.surfaceRaised, strong: palette.surfaceStrong },
        'text-primary': palette.text,
        'text-muted': palette.textMuted,
        'text-dim': palette.textDim,
        border: { DEFAULT: palette.hairline, strong: palette.hairlineStrong },
        success: palette.success,
        error: palette.error,
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(3rem, 6.25vw, 7.5rem)', { lineHeight: '0.86', letterSpacing: '-0.04em' }],        statement: ['clamp(1.75rem, 3.6vw, 3.5rem)', { lineHeight: '1.33', letterSpacing: '-0.028em' }],
        'heading-xl': ['clamp(2.25rem, 3.8vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
      },
      fontWeight: {
        title: '640',
      },
      maxWidth: {
        editorial: '84rem',
      },
      aspectRatio: {
        portrait: '4 / 5',
      },
      gridTemplateRows: {
        hero: 'auto 1fr auto',
      },
    },
  },
  plugins: [],
}
