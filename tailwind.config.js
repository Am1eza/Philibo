/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("tailwindcss/plugin")(function ({ addVariant }) {
      // Enable `rtl:` and `ltr:` variants based on the document direction.
      // Examples:
      // - rtl:text-right
      // - ltr:ml-2
      addVariant("rtl", '&:where([dir="rtl"] &)');
      addVariant("ltr", '&:where([dir="ltr"] &)');
    }),
  ],
};
