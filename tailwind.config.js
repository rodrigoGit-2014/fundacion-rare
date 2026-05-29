/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hope: {
          50:  '#FEF3EE',
          100: '#FDE6D8',
          200: '#FBC8AA',
          300: '#F8A474',
          400: '#F47C3C',
          500: '#E8621A',
          600: '#D05010',
          700: '#A83D0C',
          800: '#852F0A',
          900: '#6A2508',
        },
        trust: {
          50:  '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#0D9488',
          600: '#0F766E',
          700: '#115E59',
          800: '#134E4A',
          900: '#0D3D39',
        },
        warm: {
          50:  '#FFFBF5',
          100: '#FEF3DC',
          200: '#FCE4AF',
          300: '#FAD07A',
          400: '#F7BB44',
          500: '#F4A012',
          600: '#E08A08',
          700: '#B86E06',
        },
        stone: {
          50:  '#FAFAF7',
          100: '#F5F4EF',
          200: '#E8E5DC',
          300: '#D5D0C4',
          400: '#ADA897',
          500: '#7D7768',
          600: '#5C5649',
          700: '#433E32',
          800: '#2C2820',
          900: '#1A1712',
        },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        accent: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '1.25rem',
        'pill': '9999px',
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
        'card-hover': '0 16px 48px -8px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08)',
        'cta': '0 8px 32px -4px rgba(232,98,26,0.45)',
        'cta-teal': '0 8px 32px -4px rgba(13,148,136,0.30)',
        'hero-img': '0 40px 100px -20px rgba(44,40,32,0.30), 0 16px 40px -8px rgba(44,40,32,0.15)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
