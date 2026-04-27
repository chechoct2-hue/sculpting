import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // New purple-white design system
        purple: '#6B21A8',
        'purple-mid': '#7C3AED',
        'purple-light': '#A855F7',
        'purple-pale': '#EDE9FE',
        'purple-glow': '#C084FC',
        // Neutral / surface
        deep: '#0F0A1A',
        mid: '#1A1030',
        soft: '#2D1F4A',
        // Text
        white: '#FFFFFF',
        'off-white': '#F8F6FF',
        cream: '#E8E2F8',
        'cream-2': '#D4CCF0',
        // Legacy aliases (keep for compat during migration)
        ink: '#0F0A1A',
        'ink-mid': '#1A1030',
        'ink-soft': '#2D1F4A',
        coral: '#A855F7',       // remapped to purple-light
        'coral-h': '#C084FC',
        violet: '#6B21A8',      // remapped to purple
        'violet-h': '#7C3AED',
        gold: '#C084FC',
        mint: '#A855F7',
      },
      fontFamily: {
        syne: ['var(--font-syne)', 'serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
        grotesk: ['var(--font-space-grotesk)', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'layer-scan': 'layerScan 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'bg-drift': 'bgDrift 20s ease-in-out infinite',
        'spring-in': 'springIn 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(168,85,247,0.3), 0 0 40px rgba(107,33,168,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(168,85,247,0.6), 0 0 80px rgba(107,33,168,0.3)' },
        },
        layerScan: {
          '0%': { top: '-2%', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { top: '102%', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        bgDrift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        springIn: {
          '0%': { opacity: '0', transform: 'scale(0.85) translateY(20px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        hbf1: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        hbf2: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(-30px, 50px) scale(1.15)' },
          '66%': { transform: 'translate(20px, -20px) scale(0.85)' },
        },
      },
      backgroundSize: {
        '200': '200% 200%',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
}
export default config
