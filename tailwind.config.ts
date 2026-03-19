import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF7E4',
          100: '#F5EDCA',
          200: '#ECDB95',
          300: '#E2C960',
          400: '#D9B84B',
          500: '#D4AF37',
          600: '#B8962E',
          700: '#8C7223',
          800: '#604E18',
          900: '#34290D',
        },
        surface: {
          DEFAULT: '#0A0A0A',
          50: '#1A1A1A',
          100: '#151515',
          200: '#121212',
          300: '#0F0F0F',
          400: '#0C0C0C',
          500: '#0A0A0A',
          600: '#080808',
          700: '#050505',
          800: '#030303',
          900: '#000000',
        },
        maroon: {
          DEFAULT: '#6B1D2A',
          50: '#F2D5DA',
          100: '#E6ABB5',
          200: '#CD576B',
          300: '#A63248',
          400: '#8B2739',
          500: '#6B1D2A',
          600: '#571825',
          700: '#43121B',
          800: '#2F0C13',
          900: '#1B070A',
        },
        cream: '#F5F0E8',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5EDCA 50%, #D4AF37 100%)',
        'gold-shimmer':
          'linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.3) 50%, transparent 100%)',
      },
      animation: {
        shimmer: 'shimmer 2.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
