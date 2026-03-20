/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b1220',
        night: '#111827',
        mist: '#94a3b8',
        coral: '#c7775f',
        aqua: '#86a3ad',
        gold: '#bfa06a',
      },
      boxShadow: {
        glow: '0 10px 30px rgba(2, 6, 23, 0.16)',
        card: '0 14px 34px rgba(2, 6, 23, 0.24)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top, rgba(148, 163, 184, 0.1), transparent 34%), linear-gradient(180deg, rgba(15, 23, 42, 0.98), rgba(2, 6, 23, 0.96))',
      },
      animation: {
        pulseline: 'pulseline 4.5s ease-in-out infinite',
      },
      keyframes: {
        pulseline: {
          '0%, 100%': { opacity: '0.92' },
          '50%': { opacity: '1' },
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Public Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
