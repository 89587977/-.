/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        walnut: {
          950: '#0D0907',
          900: '#16100C',
          850: '#1A130F',
          800: '#241A14',
          700: '#35261D',
        },
        parchment: {
          50: '#FAF6F0',
          100: '#F2EADF',
          200: '#E5D8C5',
          300: '#D1BEA2',
        },
        gilt: {
          300: '#F2DC8C',
          400: '#E9CB6B',
          500: '#D4AF37',
          600: '#B08D26',
          700: '#8A6B19',
        },
        amberwarm: '#FFB85C',
        ink: {
          light: '#F7F2E8',
          muted: '#B5A798',
          dark: '#261B14',
          soft: '#5C4A3D',
        },
      },
      fontFamily: {
        serif: ['"Songti SC"', 'STSong', '"Noto Serif SC"', 'SimSun', 'Georgia', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 16px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(233, 203, 107, 0.16)',
        gilt: '0 8px 24px rgba(212, 175, 55, 0.25)',
      },
    },
  },
  plugins: [],
};
