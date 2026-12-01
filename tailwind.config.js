/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#132539',
        marine: '#1B4A73',
        azure: '#2D74AC',
        skyline: '#7FA8C9',
        sand: '#B08A5C',
        parchment: '#F7F4EE',
        porcelain: '#FCFBF9',
        mist: '#E7EDF1',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -25px rgba(19, 37, 57, 0.35)',
      },
    },
  },
  plugins: [],
}
