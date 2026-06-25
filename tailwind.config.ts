import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        crest: {
          ink: '#16120F',
          charcoal: '#211B17',
          plum: '#4A1F2B',
          wine: '#6D2A3C',
          gold: '#C2A15A',
          'gold-soft': '#D9C290',
          cream: '#F7F2E9',
          sand: '#E7DCC8',
          stone: '#6F6A61',
          mist: '#FBF8F2',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      letterSpacing: {
        eyebrow: '0.28em',
      },
      maxWidth: {
        content: '1200px',
        prose: '68ch',
      },
      spacing: {
        section: 'clamp(4rem, 9vw, 8rem)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 18px 50px -28px rgba(22, 18, 15, 0.45)',
        lift: '0 30px 70px -32px rgba(22, 18, 15, 0.55)',
        gold: '0 18px 40px -22px rgba(194, 161, 90, 0.6)',
      },
      transitionTimingFunction: {
        crest: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'ken-burns': {
          from: { transform: 'scale(1.05)' },
          to: { transform: 'scale(1.16)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease-crest both',
        'ken-burns': 'ken-burns 18s ease-out alternate infinite',
      },
    },
  },
  plugins: [],
};

export default config;
