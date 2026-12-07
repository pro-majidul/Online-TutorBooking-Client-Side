/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Keep `dark:` utilities in sync with the in-app theme toggle (not the OS setting)
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        bannerImg: "url('https://i.ibb.co.com/syJxJRd/hand-drawn-business-people-illus.png')",
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        light: {
          "primary": "#5A3FD6",
          "primary-content": "#FFFFFF",
          "secondary": "#FF6F9F",
          "secondary-content": "#2A0A18",
          "accent": "#14A37F",
          "accent-content": "#FFFFFF",
          "neutral": "#1C1B3A",
          "neutral-content": "#F3F2FA",
          "base-100": "#FFFFFF",
          "base-200": "#F3F2FA",
          "base-300": "#E4E2F0",
          "base-content": "#1C1B3A",
          "info": "#3B82F6",
          "success": "#14A37F",
          "warning": "#E8A317",
          "error": "#E0445A",
          "--rounded-box": "1.25rem",
          "--rounded-btn": "0.75rem",
          "--rounded-badge": "9999px",
          "--btn-focus-scale": "0.98",
        },
      },
      {
        dark: {
          "primary": "#8B76FF",
          "primary-content": "#120E2E",
          "secondary": "#FF7FA9",
          "secondary-content": "#2A0A18",
          "accent": "#2CC79C",
          "accent-content": "#05261D",
          "neutral": "#E9E8F5",
          "neutral-content": "#15142B",
          "base-100": "#15142B",
          "base-200": "#1D1C38",
          "base-300": "#2C2A52",
          "base-content": "#E9E8F5",
          "info": "#60A5FA",
          "success": "#2CC79C",
          "warning": "#F5B83D",
          "error": "#F2667A",
          "--rounded-box": "1.25rem",
          "--rounded-btn": "0.75rem",
          "--rounded-badge": "9999px",
          "--btn-focus-scale": "0.98",
        },
      },
      "cupcake", "cmyk", "coffee",
    ],
  },
}
