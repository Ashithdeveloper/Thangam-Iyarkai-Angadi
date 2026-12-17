import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B4332',
          50: '#EEF5F0',
          100: '#D8E8DD',
          200: '#B5D3BF',
          500: '#2D6A4F',
          600: '#24553F',
          700: '#1B4332',
          800: '#133024',
          900: '#0C2018',
        },
        leaf: {
          DEFAULT: '#39723A',
          light: '#528C53',
          dark: '#2A572B',
        },
        sage: {
          DEFAULT: '#E9EFDF',
          light: '#F3F7ED',
          medium: '#DCE6CE',
          muted: '#8FA382',
        },
        mint: {
          DEFAULT: '#E6F4EA',
          soft: '#F1F8F3',
        },
        cream: {
          DEFAULT: '#FAF8F1',
          warm: '#F5F0E3',
          card: '#FFFDF8',
        },
        ink: {
          DEFAULT: '#1B2B1D',
          muted: '#526354',
          subtle: '#7B8C7D',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(27, 67, 50, 0.06), 0 2px 6px -1px rgba(27, 67, 50, 0.04)',
        'card-hover': '0 14px 30px -6px rgba(27, 67, 50, 0.12), 0 4px 12px -2px rgba(27, 67, 50, 0.06)',
        soft: '0 2px 12px rgba(27, 67, 50, 0.05)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
