import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#fefcf8',
          warm: '#f8f1e3',
          card: '#ffffff',
          accent: '#f5ede0',
          deep: '#2d2517',
        },
        accent: {
          DEFAULT: '#F37A24',
          deep: '#B85416',
          terracota: '#D46D2A',
        },
        sand: '#E5DCC8',
        text: {
          DEFAULT: '#2d2517',
          soft: '#5a4f3e',
          muted: '#8a7e6a',
        },
      },
      boxShadow: {
        'sm-warm': '0 4px 12px -4px rgba(45, 37, 23, 0.1)',
        'md-warm': '0 12px 32px -12px rgba(45, 37, 23, 0.18)',
        'lg-warm': '0 30px 80px -30px rgba(45, 37, 23, 0.3)',
        'cta': '0 12px 28px -10px rgba(243, 122, 36, 0.55)',
      },
      borderRadius: {
        'lg-soft': '16px',
        'xl-soft': '24px',
      },
      transitionTimingFunction: {
        'ease-out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.text.soft'),
            '--tw-prose-headings': theme('colors.text.DEFAULT'),
            '--tw-prose-links': theme('colors.accent.DEFAULT'),
            '--tw-prose-bold': theme('colors.text.DEFAULT'),
            '--tw-prose-quotes': theme('colors.accent.DEFAULT'),
            '--tw-prose-quote-borders': theme('colors.accent.DEFAULT'),
            'h1, h2, h3, h4': { fontFamily: theme('fontFamily.display').toString() },
            'a': { textDecoration: 'underline', textUnderlineOffset: '4px' },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
