/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ctx: {
          navy: '#0C1635',
          deep: '#05122A',
          blue: '#2663FF',
          accent: '#2E6CF6',
          mid: '#0A1F3D',
          steel: '#1B3A6D',
          bright: '#2B5BB5',
          mist: '#F8FAFC',
          haze: '#E6E9EF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s ease-out forwards',
        'orbit-slow': 'orbit-slow 18s ease-in-out infinite',
        'orbit-slower': 'orbit-slower 22s ease-in-out infinite',
        'orbit-medium': 'orbit-medium 15s ease-in-out infinite',
        'logo-enter': 'logo-enter 0.6s ease-out forwards',
        'headline-enter': 'headline-enter 0.8s ease-out forwards',
        'subheadline-enter': 'subheadline-enter 0.9s ease-out 0.15s forwards',
        'cta-enter': 'cta-enter 0.8s ease-out 0.3s forwards',
        'card-fade-up': 'card-fade-up 0.6s ease-out forwards',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'count-up': 'count-up 0.8s ease-out forwards',
        'gradient-drift': 'gradient-drift 12s ease infinite',
        'grid-pan': 'grid-pan 1.2s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'shine': 'shine 3s linear infinite',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 30px, 0)' },
          'to': { opacity: '1', transform: 'translateZ(0)' },
        },
        'orbit-slow': {
          '0%': { transform: 'translate(0) rotate(0)' },
          '50%': { transform: 'translate(30px, -30px) rotate(180deg)' },
          '100%': { transform: 'translate(0) rotate(360deg)' },
        },
        'orbit-slower': {
          '0%': { transform: 'translate(0) rotate(0)' },
          '50%': { transform: 'translate(-40px, 40px) rotate(180deg)' },
          '100%': { transform: 'translate(0) rotate(360deg)' },
        },
        'orbit-medium': {
          '0%': { transform: 'translate(0) rotate(0)' },
          '50%': { transform: 'translate(20px, 20px) rotate(180deg)' },
          '100%': { transform: 'translate(0) rotate(360deg)' },
        },
        'logo-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 12px, 0) scale3d(0.95, 0.95, 1)' },
          'to': { opacity: '1', transform: 'translateZ(0) scaleZ(1)' },
        },
        'headline-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 30px, 0)' },
          'to': { opacity: '1', transform: 'translateZ(0)' },
        },
        'subheadline-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 30px, 0)' },
          'to': { opacity: '1', transform: 'translateZ(0)' },
        },
        'cta-enter': {
          '0%': { opacity: '0', transform: 'translate3d(0, 30px, 0)' },
          'to': { opacity: '1', transform: 'translateZ(0)' },
        },
        'card-fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 30px, 0)' },
          'to': { opacity: '1', transform: 'translateZ(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(58, 110, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(58, 110, 255, 0.6)' },
        },
        'count-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 20px, 0)' },
          'to': { opacity: '1', transform: 'translateZ(0)' },
        },
        'gradient-drift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'grid-pan': {
          '0%': { transform: 'translate(0)' },
          '100%': { transform: 'translate(20px, 20px)' },
        },
        'shimmer': {
          '0%': { transform: 'translate(-100%) skew(-15deg)' },
          '100%': { transform: 'translate(200%) skew(-15deg)' },
        },
        'shine': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
