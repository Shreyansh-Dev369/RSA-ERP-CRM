/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0E0F',
          900: '#14181A',
          800: '#1E2224',
          700: '#33393C',
          500: '#5B6266',
          300: '#9AA3A6',
        },
        teal: {
          900: '#083A36',
          700: '#0F6E64',
          500: '#149C90',
          400: '#36B5AE',
          200: '#AEE6DF',
          100: '#E3F7F4',
        },
        paper: {
          DEFAULT: '#FFFFFF',
          tint: '#F5FBFA',
        },
        module: {
          admin: '#149C90',
          teacher: '#7C5CFC',
          student: '#FF9F43',
          crm: '#FF4D8D',
          erp: '#3E7BFA',
          hrms: '#A855F7',
          accounts: '#D4A017',
          tasks: '#F5A524',
          attendance: '#06AED4',
          alert: '#F0475C',
        }
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      boxShadow: {
        'flat-card': '0 10px 30px -12px rgba(11, 74, 69, 0.18)',
        'glow-teal': '0 0 25px rgba(20, 156, 144, 0.35)',
        'glow-gold': '0 0 25px rgba(212, 160, 23, 0.35)',
        'glow-rose': '0 0 25px rgba(255, 77, 141, 0.35)',
      }
    },
  },
  plugins: [],
}
