export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#d8e8ff',
          DEFAULT: '#4d82ff',
          dark: '#2f5ce5'
        }
      },
      boxShadow: {
        soft: '0 20px 45px rgba(34, 72, 142, 0.08)',
      },
      borderRadius: {
        xl: '1.75rem',
      },
    },
  },
  plugins: [],
};
