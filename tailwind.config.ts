// // import type { Config } from 'tailwindcss'

// // const config: Config = {
// //   content: [
// //     './pages/**/*.{js,ts,jsx,tsx,mdx}',
// //     './components/**/*.{js,ts,jsx,tsx,mdx}',
// //     './app/**/*.{js,ts,jsx,tsx,mdx}',
// //   ],
// //   theme: {
// //     extend: {
// //       backgroundImage: {
// //         'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
// //         'gradient-conic':
// //           'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
// //       },
// //     },
// //   },
// //   plugins: [],
// // }
// // export default config

// import type { Config } from "tailwindcss"

// const config = {
//   darkMode: ["class"],
//   content: [
//     "./pages/**/*.{ts,tsx}",
//     "./components/**/*.{ts,tsx}",
//     "./app/**/*.{ts,tsx}",
//     "./src/**/*.{ts,tsx}",
//     "*.{js,ts,jsx,tsx,mdx}",
//   ],
//   prefix: "",
//   theme: {
//     container: {
//       center: true,
//       padding: "2rem",
//       screens: {
//         "2xl": "1400px",
//       },
//     },
//     extend: {
//       colors: {
//         border: "hsl(var(--border))",
//         input: "hsl(var(--input))",
//         ring: "hsl(var(--ring))",
//         background: "hsl(var(--background))",
//         foreground: "hsl(var(--foreground))",
//         primary: {
//           DEFAULT: "hsl(var(--primary))",
//           foreground: "hsl(var(--primary-foreground))",
//         },
//         secondary: {
//           DEFAULT: "hsl(var(--secondary))",
//           foreground: "hsl(var(--secondary-foreground))",
//         },
//         destructive: {
//           DEFAULT: "hsl(var(--destructive))",
//           foreground: "hsl(var(--destructive-foreground))",
//         },
//         muted: {
//           DEFAULT: "hsl(var(--muted))",
//           foreground: "hsl(var(--muted-foreground))",
//         },
//         accent: {
//           DEFAULT: "hsl(var(--accent))",
//           foreground: "hsl(var(--accent-foreground))",
//         },
//         popover: {
//           DEFAULT: "hsl(var(--popover))",
//           foreground: "hsl(var(--popover-foreground))",
//         },
//         card: {
//           DEFAULT: "hsl(var(--card))",
//           foreground: "hsl(var(--card-foreground))",
//         },
//         // Professional color palette
//         "professional-blue": {
//           50: "hsl(210 30% 95%)",
//           100: "hsl(210 25% 90%)",
//           200: "hsl(210 20% 80%)",
//           300: "hsl(210 15% 70%)",
//           400: "hsl(210 10% 50%)",
//           500: "hsl(210 80% 25%)", // Primary Blue
//           600: "hsl(210 80% 20%)",
//           700: "hsl(210 80% 15%)",
//           800: "hsl(210 80% 10%)", // Darkest Blue/Gray
//           900: "hsl(210 80% 5%)",
//           950: "hsl(210 80% 2%)",
//         },
//         "professional-cyan": {
//           50: "hsl(200 70% 95%)",
//           100: "hsl(200 70% 90%)",
//           200: "hsl(200 70% 80%)",
//           300: "hsl(200 70% 70%)",
//           400: "hsl(200 70% 55%)", // Lighter Mid Blue
//           500: "hsl(200 70% 40%)", // Mid Blue
//           600: "hsl(200 70% 30%)",
//           700: "hsl(200 70% 20%)",
//           800: "hsl(200 70% 15%)",
//           900: "hsl(200 70% 10%)",
//           950: "hsl(200 70% 5%)",
//         },
//         "professional-green": {
//           50: "hsl(150 60% 95%)",
//           100: "hsl(150 60% 90%)",
//           200: "hsl(150 60% 80%)",
//           300: "hsl(150 60% 70%)",
//           400: "hsl(150 60% 55%)", // Lighter Emerald Green
//           500: "hsl(150 60% 40%)", // Emerald Green
//           600: "hsl(150 60% 30%)",
//           700: "hsl(150 60% 20%)",
//           800: "hsl(150 60% 15%)",
//           900: "hsl(150 60% 10%)",
//           950: "hsl(150 60% 5%)",
//         },
//       },
//       borderRadius: {
//         lg: "var(--radius)",
//         md: "calc(var(--radius) - 2px)",
//         sm: "calc(var(--radius) - 4px)",
//       },
//       keyframes: {
//         "accordion-down": {
//           from: { height: "0" },
//           to: { height: "var(--radix-accordion-content-height)" },
//         },
//         "accordion-up": {
//           from: { height: "var(--radix-accordion-content-height)" },
//           to: { height: "0" },
//         },
//       },
//       animation: {
//         "accordion-down": "accordion-down 0.2s ease-out",
//         "accordion-up": "accordion-up 0.2s ease-out",
//       },
//     },
//   },
//   plugins: [require("tailwindcss-animate")],
// } satisfies Config

// export default config

import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // New custom palette colors from the image
        "palette-dark-navy": "#0D1E4C",
        "palette-light-purple": "#C48CB3",
        "palette-pale-pink": "#E6C9D7",
        "palette-light-blue": "#83ABCE",
        "palette-dark-teal": "#26415E",
        "palette-deep-navy": "#0B1832",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
