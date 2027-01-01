/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          hover: '#193151',
          soft: '#EBF1FF',
        },
        emerald: {
          DEFAULT: '#0F766E',
          hover: '#00504A',
          soft: '#F2FFFC',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F4F6F9',
        },
        ink: {
          DEFAULT: '#0B2545',
          muted: '#3D4A5C',
          subtle: '#525F72',
        },
        line: {
          DEFAULT: '#E3E8EF',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      spacing: {
        'section-desktop': '120px',
        'section-mobile': '72px',
      },
    },
  },
  plugins: [],
}
