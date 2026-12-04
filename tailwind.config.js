/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#faf7f2',
          100: '#f3ede3',
          200: '#e6dccb',
        },
        espresso: {
          400: '#a08a76',
          500: '#7d6552',
          600: '#5f4a3a',
          700: '#463629',
          800: '#2e2318',
          900: '#1c150e',
        },
        ember: {
          400: '#e0965a',
          500: '#d17f3f',
          600: '#b3662b',
        },
        sage: {
          500: '#6b8f71',
          600: '#54755a',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
