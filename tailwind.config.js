/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", 
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  variants: {
    extend: {
      // برای کلاس‌های position و translate
      inset: ["ltr", "rtl"],
      translate: ["ltr", "rtl"],
      // و غیره...
    },
  },
  plugins: [],
};
