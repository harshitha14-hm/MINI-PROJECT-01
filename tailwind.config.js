/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigoPrimary: '#4F46E5',
        softViolet: '#8B5CF6',
        lavenderBg: '#EEF2FF',
        deepNavy: '#1E1B4B',
        lightGrey: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(30, 27, 75, 0.06), 0 8px 24px -6px rgba(79, 70, 229, 0.08)',
        cardHover: '0 4px 12px rgba(30, 27, 75, 0.08), 0 14px 30px -8px rgba(79, 70, 229, 0.14)',
      },
    },
  },
  plugins: [],
}
