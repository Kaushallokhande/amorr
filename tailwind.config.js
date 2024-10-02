/**@type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blueText: '#651BC7',
        lightBlue: '#F5E0F7',
        lightGrayText: '#7D7777',
        inputBg: '#D9D9D9',
        inputBg2: '#D4CFD5',
        defaultText: '#3B3535',
      },
    },
  },
  plugins: [],
};
