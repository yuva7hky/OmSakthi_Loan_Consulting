import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FFFCF5',
          100: '#FDF5DF',
          200: '#FAE7B8',
          300: '#F5D37E',
          400: '#EBB93C',
          500: '#D9A514',
          600: '#B8860B',
          700: '#926709',
          800: '#74500B',
          900: '#5C3F0B',
        },
        charcoal: {
          DEFAULT: '#242424',
          muted: '#57534E',
          light: '#78716C',
        },
        forest: {
          DEFAULT: '#14532D',
          light: '#166534',
          soft: '#ECFDF5',
        },
        cream: '#FFFCF5',
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans Tamil"', 'system-ui', '-apple-system', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(184, 134, 11, 0.08), 0 2px 8px -2px rgba(36, 36, 36, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(184, 134, 11, 0.16), 0 4px 12px -2px rgba(36, 36, 36, 0.06)',
        header: '0 2px 16px rgba(36, 36, 36, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
