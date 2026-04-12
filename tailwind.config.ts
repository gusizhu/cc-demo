import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'source-serif-pro': ['"Source Serif Pro"', 'serif'],
        'radio-canada-big': ['"Radio Canada Big"', 'sans-serif'],
        'geist-mono': ['"Geist Mono"', 'monospace'],
      },
      tracking: {
        'tight': '-0.025em',
        'tighter': '-0.05em',
        'widest': '0.2em',
        'wider': '0.15em',
      },
    },
  },
  plugins: [],
} satisfies Config
