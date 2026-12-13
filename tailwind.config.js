/** @type {import('tailwindcss').Config} */
import tailwindScrollbar from 'tailwind-scrollbar';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        carbon: {
          DEFAULT: '#0F0D0B',
          soft: '#181411',
          panel: '#1F1A16',
        },
        ivory: {
          DEFAULT: '#FAF6F0',
          warm: '#F2EAE0',
          muted: '#E6DACB',
        },
        blaze: {
          DEFAULT: '#FF6B00',
          bright: '#FF8C00',
          deep: '#D94E00',
          glow: '#FFB26B',
          tint: '#FFF1E5',
        },
      },
      keyframes: {
        'reel-scroll': {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'rec-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
      },
      animation: {
        'reel-scroll': 'reel-scroll 26s linear infinite',
        'rec-blink': 'rec-blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [tailwindScrollbar],
};
