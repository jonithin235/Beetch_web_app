/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#11100e',
        steel: '#201913',
        charcoal: '#191715',
        panel: '#26211d',
        'dark-line': '#554237',
        signal: '#ff5500',
        ember: '#ffad73',
        cream: '#fff7ec',
        paper: '#faf7f2',
        sand: '#f1e5d5',
        line: '#e4ddd4',
        muted: '#514a42',
        accent: '#a23812',
        'accent-soft': '#fff0e6',
      },
    },
  },
}
