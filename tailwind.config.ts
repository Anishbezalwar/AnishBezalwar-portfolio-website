import type { Config } from "tailwindcss";
import cn from "./src/utils/cn";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],

  theme: {
    extend: {
      animation: {
        spotlight:
          "spotlight 2s ease 0.75s 1 forwards",

        // Infinite Moving Cards Animation
        scroll:
          "scroll var(--animation-duration,40s) linear infinite var(--animation-direction,forwards)",
      },

      keyframes: {
        spotlight: {
          "0%": {
            opacity: "0",
            transform: "translate(-72%, -62%) scale(0.5)",
          },

          "100%": {
            opacity: "1",
            transform: "translate(-50%, -40%) scale(1)",
          },
        },

        // Infinite Moving Cards Keyframes
        scroll: {
          from: {
            transform: "translateX(0)",
          },

          to: {
            transform: "translateX(calc(-50% - 0.5rem))",
          },
        },
      },
    },
  },

  plugins: [],
};

export default config;