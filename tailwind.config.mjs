/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#f2ede3',
        ink: '#16140f',
        signal: '#ff5b1f',   // decorative and large-type only, not body text on paper
        pine: '#1d4a3b',     // secondary, passes AA on paper
        primary: '#16140f',  // buttons and links use ink
        'primary-soft': '#ffe3d6',
        accent: '#1d4a3b',
        neutral: {
          50: '#faf8f3',
          100: '#f2ede3',
          200: '#e4dccb',
          300: '#cfc6b3',
          400: '#a39b89',
          500: '#7d7666',
          600: '#5f5a4d',
          700: '#454136',
          800: '#2b2820',
          900: '#16140f',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        slab: '6px 6px 0 0 #16140f',
      },
    },
  },
  plugins: [],
};
