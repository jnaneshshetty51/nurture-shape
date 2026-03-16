import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          DEFAULT: '#F2A7BB',
          light: '#F9D5E0',
          dark: '#E8879F',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#DFC07A',
          dark: '#A8842A',
          muted: '#EDD9A3',
        },
        beige: '#F5EDE0',
        ivory: '#FFFAF4',
        cream: '#FAF3EA',
        charcoal: '#1C1C1E',
        text: {
          primary: '#2C2C2E',
          secondary: '#6B6B6B',
          muted: '#9B9B9B',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.1' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 4rem)', { lineHeight: '1.15' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.2' }],
      },
      borderRadius: {
        card: '1.25rem',
        pill: '9999px',
      },
      boxShadow: {
        luxury: '0 4px 32px rgba(201, 168, 76, 0.12)',
        card: '0 8px 40px rgba(44, 44, 46, 0.08)',
        'card-hover': '0 16px 56px rgba(44, 44, 46, 0.14)',
        'gold-glow': '0 0 24px rgba(201, 168, 76, 0.30)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.04)', opacity: '0.92' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FFFAF4 0%, #F9D5E0 50%, #F5EDE0 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)',
        'blush-to-ivory': 'linear-gradient(180deg, #F9D5E0 0%, #FFFAF4 100%)',
        'ivory-to-beige': 'linear-gradient(180deg, #FFFAF4 0%, #F5EDE0 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #DFC07A 100%)',
        'blush-gradient': 'linear-gradient(135deg, #F2A7BB 0%, #C9A84C 100%)',
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
}

export default config
