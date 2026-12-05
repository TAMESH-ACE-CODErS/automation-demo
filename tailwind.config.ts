import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        rule: '#EDEEF3',
        graphite: '#44494D',
        ink: '#191B1D',
        accent: '#475BA1',
      },
      fontFamily: {
        sans: ['Archivo Variable', 'Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        micro: '0.16em',
      },
    },
  },
  plugins: [],
} satisfies Config
