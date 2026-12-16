/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        'cream-dark': '#F3EDE3',
        espresso: '#231815',
        'espresso-soft': '#4A3A33',
        terracotta: '#C85A32',
        'terracotta-dark': '#A8451F',
        'terracotta-light': '#F4DFD3',
        sage: '#6B7A5A',
        gold: '#D9A441',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
