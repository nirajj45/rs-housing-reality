/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          900: '#0F172A',
          950: '#020617',
        },
        brand: {
          50: '#FAFDFB',
          100: '#F0FDF4',
          200: '#DCFCE7',
          500: '#10B981', // Emerald Fresh Accent
          600: '#059669',
          900: '#064E3B',
        },
        gold: {
          50: '#FFFDF5',
          100: '#FEF9C3',
          400: '#F59E0B',
          500: '#D97706', // Rich Warm Amber Gold
          600: '#B45309',
        },
        cream: {
          50: '#FAFBFD', // Fresh crisp white-slate
          100: '#F1F5F9',
          200: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'fresh': '0 20px 40px -15px rgba(15, 23, 42, 0.07)',
        'fresh-hover': '0 25px 50px -12px rgba(217, 119, 6, 0.18)',
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.06)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        }
      }
    },
  },
  plugins: [],
}
