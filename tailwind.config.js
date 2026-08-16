/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        // Dark cinematic theme
        background: '#0a0a0a',
        'background-elevated': '#111111',
        'background-card': '#161616',
        foreground: '#fafafa',
        'foreground-muted': '#a3a3a3',
        'foreground-subtle': '#737373',
        border: '#262626',
        'border-hover': '#404040',
        accent: '#ffffff',
        'accent-muted': '#d4d4d4',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-up-delay-1': 'slideUp 0.8s ease-out 0.1s forwards',
        'slide-up-delay-2': 'slideUp 0.8s ease-out 0.2s forwards',
        'slide-up-delay-3': 'slideUp 0.8s ease-out 0.3s forwards',
        'slide-up-delay-4': 'slideUp 0.8s ease-out 0.4s forwards',
        'slide-up-delay-5': 'slideUp 0.8s ease-out 0.5s forwards',
        'video-reveal': 'videoReveal 1.2s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        videoReveal: {
          '0%': { opacity: '0', transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'hero-vignette': 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 70%)',
        'video-blend': 'linear-gradient(90deg, transparent 0%, rgba(10,10,10,0.3) 40%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.9) 80%, #0a0a0a 100%)',
        'video-blend-reverse': 'linear-gradient(270deg, transparent 0%, rgba(10,10,10,0.3) 40%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.9) 80%, #0a0a0a 100%)',
      },
    },
  },
  plugins: [],
}