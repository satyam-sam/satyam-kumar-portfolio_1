/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1220',
          surface: '#101A2C',
          panel: '#141F35',
          border: '#22304A',
        },
        frost: {
          DEFAULT: '#F4F6F8',
          surface: '#FFFFFF',
          panel: '#FCFDFE',
          border: '#E1E7EE',
        },
        signal: {
          50: '#EBFBF8',
          100: '#D2F5EE',
          300: '#7FE0D1',
          400: '#3FCCB8',
          500: '#1FB8A6',
          600: '#159386',
          700: '#106F66',
        },
        gauge: {
          300: '#FFD08A',
          400: '#FFB75D',
          500: '#F2A33C',
          600: '#D6822A',
        },
        slate: {
          950: '#0B1220',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(31,184,166,0.25), 0 8px 30px -8px rgba(31,184,166,0.35)',
        'glow-amber': '0 0 0 1px rgba(242,163,60,0.3), 0 8px 30px -8px rgba(242,163,60,0.35)',
        panel: '0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 60px -20px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'grid-light': 'linear-gradient(to right, rgba(11,18,32,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,18,32,0.045) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-cell': '36px 36px',
      },
      animation: {
        'flow-pulse': 'flowPulse 3.4s ease-in-out infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
        blink: 'blink 2.2s ease-in-out infinite',
      },
      keyframes: {
        flowPulse: {
          '0%': { top: '0%', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
    },
  },
  plugins: [],
}
