/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f0',
          100: '#dcf2dc',
          200: '#bce4bc',
          300: '#8dd08d',
          400: '#5bb35b',
          500: '#2d5a27',
          600: '#2a4f24',
          700: '#23421e',
          800: '#1c3518',
          900: '#162b13',
        },
        secondary: {
          50: '#f2f7f4',
          100: '#e1ede6',
          200: '#c3d9cd',
          300: '#9bbda8',
          400: '#4a7c59',
          500: '#4a7c59',
          600: '#3f6a4d',
          700: '#355741',
          800: '#2c4636',
          900: '#243a2d',
        },
        accent: {
          50: '#f7fde7',
          100: '#eef9d1',
          200: '#ddf3a9',
          300: '#c8ea75',
          400: '#8bc34a',
          500: '#8bc34a',
          600: '#7bb23c',
          700: '#5f8f2f',
          800: '#4d7228',
          900: '#405e25',
        }
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
