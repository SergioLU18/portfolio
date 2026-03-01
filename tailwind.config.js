/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Courier New"', 'monospace'],
      },
      colors: {
        // Custom dark surface shades
        surface: {
          DEFAULT: '#0a0a0a',
          card: '#141414',
          hover: '#1a1a1a',
        },
      },
      backgroundImage: {
        'dot-grid':
          'radial-gradient(circle, rgba(34,211,238,0.15) 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-sm': '28px 28px',
      },
    },
  },
  plugins: [],
}
