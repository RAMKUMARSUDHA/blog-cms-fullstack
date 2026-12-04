/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
      },
      colors: {
        brand: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            maxWidth: '100%',
            color: theme('colors.slate.700'),
            lineHeight: '1.8',
            h1: {
              fontWeight: '800',
              color: theme('colors.slate.900'),
              letterSpacing: '-0.025em',
            },
            h2: {
              fontWeight: '700',
              color: theme('colors.slate.900'),
              letterSpacing: '-0.02em',
              marginTop: '2em',
              marginBottom: '0.75em',
            },
            h3: {
              fontWeight: '600',
              color: theme('colors.slate.900'),
              marginTop: '1.6em',
            },
            blockquote: {
              fontStyle: 'italic',
              borderLeftColor: theme('colors.teal.500'),
              borderLeftWidth: '4px',
              paddingLeft: '1.25rem',
              color: theme('colors.slate.600'),
            },
            code: {
              color: theme('colors.teal.700'),
              backgroundColor: theme('colors.slate.100'),
              padding: '0.2rem 0.4rem',
              borderRadius: '0.25rem',
              fontWeight: '500',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              backgroundColor: theme('colors.slate.900'),
              color: theme('colors.slate.100'),
              padding: '1.25rem',
              borderRadius: '0.5rem',
              overflowX: 'auto',
            },
            a: {
              color: theme('colors.teal.600'),
              textDecoration: 'none',
              fontWeight: '500',
              '&:hover': {
                color: theme('colors.teal.700'),
                textDecoration: 'underline',
              },
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
