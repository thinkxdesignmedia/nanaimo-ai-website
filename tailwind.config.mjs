/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Indigo-700 keeps white text above WCAG AA. Teal is decorative only.
        primary: '#4338ca',
        'primary-soft': '#eef2ff',
        accent: '#0d9488',
        ink: '#0b1220',
        neutral: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.12)',
        lift: '0 2px 4px rgba(15, 23, 42, 0.06), 0 16px 40px -16px rgba(67, 56, 202, 0.25)',
      },
      spacing: {
        18: '4.5rem',
        20: '5rem',
        22: '5.5rem',
        24: '6rem',
      },
    },
  },
  plugins: [],
};
