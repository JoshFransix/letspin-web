/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        "3xl": { max: "1535px" },
        // => @media (max-width: 1535px) { ... }

        "2xl": { max: "1430px" },
        // => @media (max-width: 1535px) { ... }

        xl: { max: "1290px" },
        // => @media (max-width: 1279px) { ... }

        lg: { max: "1023px" },
        // => @media (max-width: 1023px) { ... }
        lgmd: { max: "930px" },
        // => @media (max-width: 930px) { ... }
        lgsm: { max: "815px" },
        // => @media (max-width: 815px) { ... }

        md: { max: "767px" },
        // => @media (max-width: 767px) { ... }

        sm: { max: "539px" },
        // => @media (max-width: 639px) { ... }
      },
      fontSize: {
        xxs: "0.5rem",
      },
    },
  },
  plugins: [],
};
