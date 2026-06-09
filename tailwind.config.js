/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-bg':           'rgb(var(--brand-bg) / <alpha-value>)',
        'brand-ink':          'rgb(var(--brand-ink) / <alpha-value>)',
        'brand-ink-muted':    'rgb(var(--brand-ink-muted) / <alpha-value>)',
        'brand-accent':       'rgb(var(--brand-accent) / <alpha-value>)',
        'brand-accent-light': 'rgb(var(--brand-accent-light) / <alpha-value>)',
        'brand-surface':      'rgb(var(--brand-surface) / <alpha-value>)',
        'brand-border':       'rgb(var(--brand-border) / <alpha-value>)',
        'brand-invert-bg':    'rgb(var(--brand-invert-bg) / <alpha-value>)',
        'brand-invert-text':  'rgb(var(--brand-invert-text) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
      },
      boxShadow: {
        'card':         '0 1px 2px rgba(77,122,99,0.06), 0 4px 12px rgba(26,25,22,0.07), 0 12px 24px rgba(26,25,22,0.05)',
        'card-hover':   '0 2px 4px rgba(77,122,99,0.10), 0 8px 20px rgba(26,25,22,0.10), 0 20px 40px rgba(26,25,22,0.07)',
        'button':       '0 1px 2px rgba(77,122,99,0.15), 0 4px 8px rgba(77,122,99,0.12)',
        'button-hover': '0 2px 4px rgba(77,122,99,0.20), 0 6px 14px rgba(77,122,99,0.18)',
      },
      letterSpacing: {
        'display': '-0.03em',
        'tight-xl': '-0.02em',
      },
      lineHeight: {
        'editorial': '1.1',
        'reading':   '1.7',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
