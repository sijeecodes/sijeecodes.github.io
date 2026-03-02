/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./scripts/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          50: '#f7f8fb',
          100: '#f1f5f9',
          900: '#0f172a',
        },
        gray: {
          200: '#e5e7eb',
          500: '#6b7280',
          600: '#4b5563',
        },
      },
    },
  },
  plugins: [],
}


