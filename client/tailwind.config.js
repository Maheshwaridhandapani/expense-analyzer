/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        neo: {
          blue: '#2563EB',
          purple: '#4F46E5',
          tint: '#F8FAFC',
          bg: '#FFFFFF',
          text: '#0F172A',
          muted: '#64748B',
          border: '#E2E8F0',
        },
        dark: {
          bg: '#000000',
          card: '#111111',
          border: '#333333',
          text: '#FFFFFF',
          muted: '#A3A3A3'
        }
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #2563EB, #4F46E5)',
        'primary-gradient-hover': 'linear-gradient(135deg, #1D4ED8, #4338CA)',
      }
    },
  },
  plugins: [],
}
