/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          900: 'var(--brand-900)',
          700: 'var(--brand-700)',
          500: 'var(--brand-500)',
        },
        accent: {
          primary: 'var(--accent-primary)',
          secondary: 'var(--accent-secondary)',
          tertiary: 'var(--accent-tertiary)',
        },
        neutral: {
          100: 'var(--neutral-100)',
          300: 'var(--neutral-300)',
          500: 'var(--neutral-500)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        'display-xl': [
          'clamp(3.5rem, 8vw, 6rem)',
          { lineHeight: '1.05', letterSpacing: '-0.02em' },
        ],
        'display-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1' }],
        h1: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2' }],
        h2: ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.3' }],
        h3: ['1.25rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        body: ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        caption: [
          '0.75rem',
          { lineHeight: '1.5', letterSpacing: '0.05em', textTransform: 'uppercase' },
        ],
      },
      spacing: {
        'space-4': '4px',
        'space-8': '8px',
        'space-16': '16px',
        'space-24': '24px',
        'space-32': '32px',
        'space-48': '48px',
        'space-64': '64px',
        'space-96': '96px',
        'space-128': '128px',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};
