/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#FFD700',
          500: '#D4AF37',
          600: '#B8860B'
        },
        grey: {
          100: '#F3F4F6',
          400: '#9CA3AF',
          600: '#6B7280',
          800: '#1F2937'
        }
      },
      fontFamily: {
        'heading': ['var(--font-poppins)', 'Poppins', 'sans-serif'],
        'body': ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
