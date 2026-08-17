/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          950: '#0A0F1F',
          900: '#111830',
          800: '#161E3A',
          700: '#2A3557',
        },
        gold: {
          400: '#F0B429',
          500: '#E8943A',
        },
        sky: {
          400: '#3FA9F5',
          500: '#2E7FD6',
        },
        module: {
          student: '#8B7CF6',
          instructor: '#F5A623',
          finance: '#1FAF7A',
          crm: '#F4436C',
          admin: '#3FA9F5',
        }
      },
      boxShadow: {
        'glass': '0 16px 40px rgba(0, 0, 0, 0.55)',
        'gold-glow': '0 0 25px rgba(240, 180, 41, 0.3)',
      }
    },
  },
  plugins: [],
}
