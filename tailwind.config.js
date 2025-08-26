// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-green": "#004643", // Deep green
        "brand-beige": "#F9F4F0", // Soft beige
        "brand-gray": {
          DEFAULT: "#5D5D5D", // Dark gray for text
          light: "#E8E8E8", // Light gray for borders/backgrounds
        },
        "brand-accent": "#ABD1C6", // A complementary accent color
      },
      fontFamily: {
        sans: ['"Inter"', "sans-serif"], // A clean, readable font
      },
    },
  },
  plugins: [],
};
