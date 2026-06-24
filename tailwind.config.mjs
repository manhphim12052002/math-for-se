import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Topic accent colors from design-system.md
        topic: {
          'linear-algebra': '#6C5CE7',
          calculus: '#FF6B6B',
          probability: '#12B8A6',
          'number-theory': '#F7A823',
          'discrete-math': '#E056A8',
          'algorithm-complexity': '#3DA5F4',
        },
      },
      borderRadius: {
        // card = 20px, button = 12px, pill = 999px
        card: '20px',
        button: '12px',
        pill: '999px',
        // shadcn compat
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 4px)',
        sm: 'calc(var(--radius) - 8px)',
      },
      boxShadow: {
        // Soft low-opacity colored shadow per design-system
        card: '0 8px 24px -8px rgba(108,92,231,0.18)',
        'card-hover': '0 12px 32px -8px rgba(108,92,231,0.28)',
        // Topic-tinted variants used in prev/next nav
        'topic-sm': '0 4px 12px -4px var(--topic-color-rgb, rgba(108,92,231,0.22))',
      },
    },
  },
  plugins: [typography],
};
