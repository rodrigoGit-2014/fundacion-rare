/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hope: {
          50:  '#FFF5F0',
          100: '#FFE8DA',
          200: '#FFCFB3',
          300: '#FFB088',
          400: '#FF8C52',
          500: '#F97316',
          600: '#EA6C0A',
          700: '#C4570A',
          800: '#9A4410',
          900: '#7A380F',
        },
        trust: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E3A8A',
          800: '#1E3070',
          900: '#172554',
        },
        warm: {
          50:  '#FFFBF7',
          100: '#FFF3E8',
          200: '#FFE4C8',
          300: '#FFD0A0',
          400: '#FFB870',
          500: '#FFA040',
          600: '#F08020',
          700: '#CC6600',
        },
        stone: {
          50:  '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          300: '#D6D3D1',
          400: '#A8A29E',
          500: '#78716C',
          600: '#57534E',
          700: '#44403C',
          800: '#292524',
          900: '#1C1917',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        accent: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '1.25rem',
        'pill': '9999px',
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
        'card-hover': '0 16px 48px -8px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08)',
        'cta': '0 8px 32px -4px rgba(249,115,22,0.40)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
