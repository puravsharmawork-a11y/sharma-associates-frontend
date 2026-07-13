/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        charcoal: 'rgb(var(--color-charcoal) / <alpha-value>)',
        graphite: 'rgb(var(--color-graphite) / <alpha-value>)',
        stone: 'rgb(var(--color-stone) / <alpha-value>)',
        sand: 'rgb(var(--color-sand) / <alpha-value>)',
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        bronze: 'rgb(var(--color-bronze) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        content: '1400px',
      },
    },
  },
  plugins: [],
};
