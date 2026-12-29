/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        coal: "#0A0A0A",
        line: "#27272A",
        muted: "#A1A1AA",
        // Abu lebih gelap khusus untuk teks muted di atas background putih (kontras AA)
        subtle: "#52525B",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
      },
      animation: {
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
