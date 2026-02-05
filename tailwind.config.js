/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7c3aed', // Violet 600
          hover: '#6d28d9',   // Violet 700
          focus: '#5b21b6',   // Violet 800
          disabled: '#c4b5fd', // Violet 300
        },
        secondary: {
          DEFAULT: '#52525b', // Zinc 600
          hover: '#3f3f46',   // Zinc 700
          focus: '#27272a',   // Zinc 800
          disabled: '#d4d4d8', // Zinc 300
        },
        danger: {
          DEFAULT: '#ef4444', // Red 500
          hover: '#dc2626',   // Red 600
          focus: '#b91c1c',   // Red 700
          disabled: '#fca5a5', // Red 300
        },
        background: '#f8fafc', // Slate 50 (App background)
        surface: '#ffffff',    // White (Card background)
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
