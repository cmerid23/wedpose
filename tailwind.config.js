/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1a1a1a',
          50: '#2a2a2a',
          100: '#242424',
          200: '#1e1e1e',
          300: '#1a1a1a',
          400: '#141414',
          500: '#0e0e0e',
        },
        cream: {
          DEFAULT: '#f5f0e8',
          100: '#faf8f3',
          200: '#f5f0e8',
          300: '#ede4d4',
          400: '#e0d4be',
        },
        gold: {
          DEFAULT: '#c9a96e',
          100: '#e8d4a8',
          200: '#dfc18a',
          300: '#c9a96e',
          400: '#b8934e',
          500: '#9e7a34',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        shimmer: 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
