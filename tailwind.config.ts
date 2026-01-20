import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        matrix: { bg: '#0a0e27', text: '#00ff00', accent: '#00cc00' },
        cyberpunk: { bg: '#0d0221', text: '#ff006e', accent: '#8338ec' },
        retro: { bg: '#ffd60a', text: '#003049', accent: '#669bbc' },
        tron: { bg: '#000000', text: '#00d9ff', accent: '#ff00ff' },
        blade: { bg: '#1a1a1a', text: '#ff0000', accent: '#ffff00' },
        chrome: { bg: '#1c1c1c', text: '#e0e0e0', accent: '#00bfff' },
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(0, 255, 0, 0.5)',
        'glow-pink': '0 0 20px rgba(255, 0, 110, 0.5)',
        'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.5)',
        'bloom': '0 0 40px rgba(255, 0, 110, 0.8), 0 0 80px rgba(131, 56, 236, 0.6)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 0.15s infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'flicker': {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};

export default config;