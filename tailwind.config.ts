import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Technical-editorial palette — see DESIGN_DIRECTION.md
        'surface-0': '#0b0d10',
        'surface-1': '#131619',
        'surface-2': '#191d21',
        'line': '#262b31',
        'line-strong': '#3a4148',
        'ink': '#eef1f4',
        'ink-muted': '#9aa3ae',
        'ink-faint': '#666f79',
        'signal': '#c98a3d',
        'slate-accent': '#5b7b93',
      },
      fontFamily: {
        sans: ['var(--font-plex-sans)', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'IBM Plex Mono', 'monospace'],
      },
      transitionTimingFunction: {
        'signal': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
