import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        hairline: '#1A1A1A',
        ink: '#FFFFFF',
        muted: '#888888',
        surface: '#0A0A0A',
        dim: '#444444',
      },
      fontFamily: {
        sans: ['Archivo Variable', 'Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        micro: '0.18em',
      },
      animation: {
        'pulse-dot': 'pulseDot 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
