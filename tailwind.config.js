/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        defaultText: '#1D252C',
        blueText: '#651BC7',

        lightBlue: '#F5E0F7',
        lightGrayText: '#7D7777',

        inputBg: '#D9D9D9',
        inputBg2: '#D4CFD5',

        chatUser: '#E9A8F2',
        chatPartner: '#F6E1F7',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        // Gradient utility class
        '.bg-gradient-purple': {
          backgroundImage: 'linear-gradient(45deg, #994ECC, #5108C4)',
        },
      });
    },
  ],
};
