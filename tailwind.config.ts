import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['PT Sans', 'sans-serif'],
        headline: ['PT Sans', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'fall': {
          '0%': { transform: 'translateY(-10vh) rotateZ(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotateZ(720deg)', opacity: '0' },
        },
        'firework': {
          '0%': { transform: 'scale(0.1)', opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'scale(1.2)', opacity: '0' },
        },
        'winner-card-in': {
          '0%': { transform: 'scale(0.5) translateY(100vh)', opacity: '0' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'led-border': {
          '0%': { borderColor: 'hsl(0, 100%, 50%)', boxShadow: '0 0 5px hsl(0, 100%, 50%), 0 0 10px hsl(0, 100%, 50%), 0 0 20px hsl(0, 100%, 50%)' },
          '16%': { borderColor: 'hsl(60, 100%, 50%)', boxShadow: '0 0 5px hsl(60, 100%, 50%), 0 0 10px hsl(60, 100%, 50%), 0 0 20px hsl(60, 100%, 50%)' },
          '33%': { borderColor: 'hsl(120, 100%, 50%)', boxShadow: '0 0 5px hsl(120, 100%, 50%), 0 0 10px hsl(120, 100%, 50%), 0 0 20px hsl(120, 100%, 50%)' },
          '50%': { borderColor: 'hsl(180, 100%, 50%)', boxShadow: '0 0 5px hsl(180, 100%, 50%), 0 0 10px hsl(180, 100%, 50%), 0 0 20px hsl(180, 100%, 50%)' },
          '66%': { borderColor: 'hsl(240, 100%, 50%)', boxShadow: '0 0 5px hsl(240, 100%, 50%), 0 0 10px hsl(240, 100%, 50%), 0 0 20px hsl(240, 100%, 50%)' },
          '83%': { borderColor: 'hsl(300, 100%, 50%)', boxShadow: '0 0 5px hsl(300, 100%, 50%), 0 0 10px hsl(300, 100%, 50%), 0 0 20px hsl(300, 100%, 50%)' },
          '100%': { borderColor: 'hsl(360, 100%, 50%)', boxShadow: '0 0 5px hsl(360, 100%, 50%), 0 0 10px hsl(360, 100%, 50%), 0 0 20px hsl(360, 100%, 50%)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fall': 'fall 5s linear forwards',
        'firework': 'firework 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'winner-card-in': 'winner-card-in 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'led-border': 'led-border 4s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
