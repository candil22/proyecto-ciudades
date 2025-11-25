/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          50: 'oklch(0.9779 0.0042 56.3756)',
          600: 'oklch(0.4650 0.1470 24.9381)',
        },
        green: {
          50: 'oklch(0.9779 0.0042 56.3756)',
          600: 'oklch(0.4650 0.1470 24.9381)',
        },
        gray: {
          50: 'oklch(0.9779 0.0042 56.3756)',
          600: 'oklch(0.4650 0.1470 24.9381)',
        }
        // Agrega los otros colores que uses
      },
    },
  },
  plugins: [],
}