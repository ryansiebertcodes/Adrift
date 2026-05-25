/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0) scale(0.95)' },
          '25%': { transform: 'translateX(-4px) scale(0.95)' },
          '75%': { transform: 'translateX(4px) scale(0.95)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shake: 'shake 0.3s ease-in-out',
        slideDown: 'slideDown 0.3s ease-out',
      },
      fontFamily: {
        garamond: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        raleway: ['Raleway', 'system-ui', 'sans-serif'],
        outfit: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

