import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8b5cf6',
          on: '#ffffff',
          container: '#6d28d9',
          'on-container': '#ede9fe',
          fixed: '#4c1d95',
          'fixed-dim': '#7c3aed',
          'on-fixed': '#ede9fe',
          'on-fixed-variant': '#c4b5fd',
          inverse: '#c4b5fd',
          tint: '#8b5cf6',
        },
        secondary: {
          DEFAULT: '#f59e0b',
          on: '#451a00',
          container: '#d97706',
          'on-container': '#fff7ed',
          fixed: '#fcd34d',
          'fixed-dim': '#fbbf24',
          'on-fixed': '#451a00',
          'on-fixed-variant': '#b45309',
        },
        tertiary: {
          DEFAULT: '#06b6d4',
          on: '#000000',
          container: '#0891b2',
          'on-container': '#e0f7fa',
          fixed: '#a5f3fc',
          'fixed-dim': '#67e8f9',
          'on-fixed': '#083344',
          'on-fixed-variant': '#0e7490',
        },
        error: {
          DEFAULT: '#f87171',
          on: '#000000',
          container: '#450a0a',
          'on-container': '#fca5a5',
        },
        surface: {
          DEFAULT: '#09090f',
          dim: '#050508',
          bright: '#141420',
          on: '#e8e8f8',
          'on-variant': '#7878a0',
          inverse: '#e8e8f8',
          'on-inverse': '#09090f',
          variant: '#1c1c32',
          'container-lowest': '#0c0c16',
          'container-low': '#111120',
          container: '#16162a',
          'container-high': '#1c1c32',
          'container-highest': '#22223a',
        },
        outline: {
          DEFAULT: '#2a2a42',
          variant: '#1e1e34',
        },
        background: {
          DEFAULT: '#09090f',
          on: '#ebebf5',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['72px', { lineHeight: '80px', letterSpacing: '-0.04em' }],
        'display-sm': ['48px', { lineHeight: '56px', letterSpacing: '-0.03em' }],
        'headline-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.02em' }],
        'headline-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em' }],
        'headline-md': ['30px', { lineHeight: '38px' }],
        'body-lg': ['20px', { lineHeight: '32px' }],
        'body-md': ['16px', { lineHeight: '24px' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.05em' }],
        'label-md': ['12px', { lineHeight: '16px' }],
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },
      spacing: {
        'stack-sm': '12px',
        'stack-md': '24px',
        'stack-lg': '48px',
        'section-desktop': '120px',
        'section-mobile': '64px',
        'grid-margin': '24px',
        'grid-gutter': '24px',
      },
      maxWidth: {
        content: '1280px',
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255,255,255,0.04), 0 8px 32px 0 rgba(0,0,0,0.5)',
        'card-hover': '0 1px 0 0 rgba(139,92,246,0.2), 0 16px 48px 0 rgba(139,92,246,0.12)',
        'primary-glow': '0 0 24px 0 rgba(139,92,246,0.55)',
        'secondary-glow': '0 0 24px 0 rgba(245,158,11,0.45)',
        'orb': '0 0 120px 40px',
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-24px) scale(1.03)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-16px) scale(1.02)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s ease-out forwards',
        'gradient-x': 'gradient-x 6s ease infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float-slow 10s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
