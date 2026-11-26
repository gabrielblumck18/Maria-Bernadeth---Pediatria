import type { Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        // Brand palette — Sage green + warm cream + deep navy
        brand: {
          50:  '#f0f7f4',
          100: '#dcede5',
          200: '#bbdacc',
          300: '#8fc0aa',
          400: '#5fa085',
          500: '#3d8369',  // primary action
          600: '#2f6a54',
          700: '#275645',
          800: '#204438',
          900: '#1b392f',
          950: '#0d1f1a',
        },
        sage: {
          50:  '#f4f7f4',
          100: '#e4ede5',
          200: '#c9dbca',
          300: '#a0bfa2',
          400: '#729f75',
          500: '#528257',
          600: '#3d6641',
          700: '#325336',
          800: '#29432d',
          900: '#223826',
          950: '#111f14',
        },
        cream: {
          50:  '#fdfaf4',
          100: '#faf4e4',
          200: '#f4e8c4',
          300: '#ead59a',
          400: '#debf6e',
          500: '#d4a94c',
          600: '#c08f38',
          700: '#a07430',
          800: '#825d2d',
          900: '#6b4d27',
          950: '#3a2812',
        },
        navy: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a5bbfd',
          400: '#8196fa',
          500: '#6372f5',
          600: '#4d52ea',
          700: '#4040cf',
          800: '#3535a7',
          900: '#1e1e5f',  // deep navy
          950: '#13133d',
        },
        // Neutrals
        stone: {
          50:  '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', ...fontFamily.serif],
        sans:    ['var(--font-inter)', ...fontFamily.sans],
        serif:   ['var(--font-fraunces)', ...fontFamily.serif],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        xs:    ['0.75rem',  { lineHeight: '1.125rem' }],
        sm:    ['0.875rem', { lineHeight: '1.375rem' }],
        base:  ['1rem',     { lineHeight: '1.625rem' }],
        lg:    ['1.125rem', { lineHeight: '1.75rem' }],
        xl:    ['1.25rem',  { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem',   { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.375rem' }],
        '4xl': ['2.25rem',  { lineHeight: '2.75rem' }],
        '5xl': ['3rem',     { lineHeight: '3.5rem' }],
        '6xl': ['3.75rem',  { lineHeight: '4.25rem' }],
        '7xl': ['4.5rem',   { lineHeight: '5rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'brand-sm': '0 1px 3px 0 rgba(61,131,105,0.12), 0 1px 2px -1px rgba(61,131,105,0.08)',
        'brand':    '0 4px 12px 0 rgba(61,131,105,0.15), 0 2px 6px -2px rgba(61,131,105,0.10)',
        'brand-lg': '0 10px 30px 0 rgba(61,131,105,0.20), 0 4px 12px -4px rgba(61,131,105,0.12)',
        'brand-xl': '0 20px 50px 0 rgba(61,131,105,0.25), 0 8px 20px -6px rgba(61,131,105,0.15)',
        'warm':     '0 4px 20px 0 rgba(212,169,76,0.18)',
        'card':     '0 2px 8px 0 rgba(0,0,0,0.06), 0 1px 3px -1px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 24px 0 rgba(0,0,0,0.10), 0 2px 8px -2px rgba(0,0,0,0.06)',
      },
      backgroundImage: {
        'gradient-radial':   'radial-gradient(var(--tw-gradient-stops))',
        'gradient-brand':    'linear-gradient(135deg, var(--tw-gradient-stops))',
        'hero-pattern':      "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233d8369' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in':       'fadeIn 0.6s ease-out forwards',
        'slide-up':      'slideUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'pulse-slow':    'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      typography: (theme: (path: string) => string) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body':    theme('colors.stone.700'),
            '--tw-prose-headings': theme('colors.navy.900'),
            '--tw-prose-links':   theme('colors.brand.600'),
            maxWidth: 'none',
            a: {
              color: theme('colors.brand.600'),
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              '&:hover': { color: theme('colors.brand.700') },
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
