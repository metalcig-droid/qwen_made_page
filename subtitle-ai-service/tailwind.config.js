/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#ededed',
        primary: '#6366f1',
        secondary: '#8b5cf6',
        accent: '#ec4899',
        card: '#171717',
        'card-hover': '#262626',
        border: '#262626',
      },
    },
  },
  plugins: [],
}
