import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          dark: '#0a0a0a',
        },
        secondary: {
          DEFAULT: '#1a1a1a',
          light: '#2a2a2a',
        },
        accent: {
          red: {
            DEFAULT: '#dc2626',
            light: '#ef4444',
            dark: '#991b1b',
          }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-red-black': 'linear-gradient(135deg, #000000 0%, #1a0000 50%, #000000 100%)',
      },
    },
  },
  plugins: [],
}
export default config
