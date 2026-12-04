/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070913',
          900: '#0D1122',
          850: '#11162B',
          800: '#161D38',
          700: '#1E2749',
          600: '#312E81',
        },
        royal: {
          DEFAULT: '#4F46E5',
          dark: '#4338CA',
          light: '#6366F1',
          bright: '#818CF8',
        },
        sky: {
          highlight: '#22D3EE',
          glow: '#A5F3FC',
        },
        canvas: {
          text: '#E2E8F0',
          muted: '#94A3B8',
          subtle: '#64748B',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': "radial-gradient(rgba(99, 102, 241, 0.16) 1px, transparent 1px)",
      },
      boxShadow: {
        'glow-sm': '0 4px 18px -3px rgba(79, 70, 229, 0.35)',
        'glow-md': '0 8px 28px -5px rgba(99, 102, 241, 0.45)',
        'glow-lg': '0 12px 38px -5px rgba(34, 211, 238, 0.35)',
        'glass': '0 12px 36px -8px rgba(15, 23, 42, 0.14)',
      },
      animation: {
        'blob': 'blob 10s infinite',
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }
    },
  },
  plugins: [],
};
