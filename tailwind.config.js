/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 8%)',
        surface: 'hsl(240, 8%, 12%)',
        'surface-elevated': 'hsl(240, 7%, 16%)',
        border: 'hsl(240, 6%, 20%)',
        primary: 'hsl(142, 76%, 45%)',
        'primary-dark': 'hsl(142, 76%, 35%)',
        accent: 'hsl(271, 91%, 65%)',
        danger: 'hsl(0, 84%, 60%)',
        warning: 'hsl(38, 92%, 50%)',
        success: 'hsl(142, 76%, 45%)',
        'text-primary': 'hsl(0, 0%, 98%)',
        'text-secondary': 'hsl(240, 5%, 64%)',
        'chart-green': 'hsl(142, 76%, 55%)',
        'chart-red': 'hsl(0, 84%, 60%)',
        'chart-blue': 'hsl(217, 91%, 60%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '20px',
        'xl': '28px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(240, 10%, 4%, 0.3)',
        'card-hover': '0 8px 32px hsla(142, 76%, 45%, 0.15)',
        'glow': '0 0 24px hsla(142, 76%, 45%, 0.4)',
        'dialog': '0 16px 48px hsla(240, 10%, 4%, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px hsla(142, 76%, 45%, 0.4)' },
          '50%': { boxShadow: '0 0 40px hsla(142, 76%, 45%, 0.6)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}