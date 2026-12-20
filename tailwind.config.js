/** @type {import('tailwindcss').Config} */

// Farben als RGB-Kanäle in CSS-Variablen (index.css), damit Hell/Dunkel automatisch wechselt
// und Tailwind-Deckkraft-Modifier wie bg-card/80 funktionieren.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './*.tsx', './components/**/*.tsx', './views/**/*.tsx'],
  // dark: gilt bei manuell gewähltem Dunkelmodus oder automatisch nach Systemeinstellung (außer bei „Hell“)
  darkMode: ['variant', ['@media (prefers-color-scheme: dark) { &:not([data-theme=light] *) }', '&:is([data-theme=dark] *)']],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        card: token('card'),
        bar: token('bar'),
        fill: token('fill'),
        label: token('label'),
        secondary: token('secondary'),
        tertiary: token('tertiary'),
        separator: token('separator'),
        accent: token('accent'),
        success: token('success'),
        warning: token('warning'),
        danger: token('danger'),
        indigo: token('indigo'),
        teal: token('teal'),
        'on-accent': token('on-accent'),
        thumb: token('thumb'),
        hero: token('hero'),
        horizon: token('horizon'),
        'hero-label': token('hero-label'),
        'hero-secondary': token('hero-secondary'),
        ridge: token('ridge'),
        trail: token('trail'),
        'on-trail': token('on-trail'),
        sun: token('sun'),
      },
      // Text und Symbole nutzen die lesbaren Varianten, Flächen die Palettenfarben oben
      textColor: Object.fromEntries(
        ['accent', 'success', 'warning', 'danger', 'indigo', 'teal'].map(name => [name, token(`${name}-text`)]),
      ),
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
