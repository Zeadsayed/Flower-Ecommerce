/** @type {import('tailwindcss').Config} */

// Tokens are declared as RGB channel triplets in src/styles/base/_tokens.scss.
// Wrapping them with <alpha-value> keeps Tailwind's opacity modifiers working,
// e.g. bg-primary/50 or text-fg/70.
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

const ramp = (name) =>
  [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].reduce(
    (scale, step) => ({ ...scale, [step]: token(`${name}-${step}`) }),
    {}
  );

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}', './node_modules/flowbite/**/*.js'],
  theme: {
    extend: {
      colors: {
        // Palette ramps — reach for these only when a semantic token doesn't fit.
        primary: { ...ramp('primary'), DEFAULT: token('primary') },
        neutral: ramp('neutral'),

        // Semantic roles. These flip automatically under .dark, which is why
        // templates built on them need no `dark:` variants.
        canvas: token('canvas'),
        surface: {
          DEFAULT: token('surface'),
          raised: token('surface-raised'),
        },
        fg: token('fg'),
        muted: token('muted'),
        subtle: token('subtle'),
        line: {
          DEFAULT: token('line'),
          strong: token('line-strong'),
        },
        'primary-hover': token('primary-hover'),
        'primary-fg': token('primary-fg'),
        'primary-subtle': token('primary-subtle'),

        accent: token('accent'),
        success: token('success'),
        warning: token('warning'),
        danger: token('danger'),
        info: token('info'),

        // Legacy aliases kept alive while pages migrate off the old palette.
        // Remove once no template references them (tracked in the redesign plan).
        secondary: token('primary-subtle'),
        'dark-blue': token('fg'),
      },

      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Cinzel', 'Georgia', 'ui-serif', 'serif'],
      },

      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.01em' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
        '5xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
      },

      borderRadius: {
        btn: '0.625rem',
        card: '1rem',
        pill: '9999px',
      },

      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        overlay: 'var(--shadow-overlay)',
      },

      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
      },
    },
  },
  plugins: [require('flowbite/plugin')],
};
