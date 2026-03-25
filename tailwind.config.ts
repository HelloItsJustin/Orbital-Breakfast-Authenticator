import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'void': '#030308',
        'deep-space': '#0a0a1a',
        'nebula': '#0f0f2e',
        'cosmic-blue': '#1a1a4e',
        'plasma-cyan': '#00f0ff',
        'plasma-cyan-dim': '#00a0aa',
        'neon-green': '#00ff88',
        'neon-green-dim': '#00aa5c',
        'solar-amber': '#ffaa00',
        'solar-amber-dim': '#aa7700',
        'alert-red': '#ff3344',
        'alert-red-dim': '#aa2233',
        'cosmic-purple': '#aa44ff',
        'cosmic-purple-dim': '#7733aa',
        'starlight': '#e0e8ff',
        'ghost': '#8899bb',
      },
      fontFamily: {
        'display': ['Space Grotesk', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'body': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.3), 0 0 60px rgba(0, 240, 255, 0.1)',
        'glow-green': '0 0 20px rgba(0, 255, 136, 0.3), 0 0 60px rgba(0, 255, 136, 0.1)',
        'glow-red': '0 0 20px rgba(255, 51, 68, 0.3), 0 0 60px rgba(255, 51, 68, 0.1)',
        'glow-amber': '0 0 20px rgba(255, 170, 0, 0.3), 0 0 60px rgba(255, 170, 0, 0.1)',
        'glow-purple': '0 0 20px rgba(170, 68, 255, 0.3), 0 0 60px rgba(170, 68, 255, 0.1)',
        'inner-glow': 'inset 0 0 30px rgba(0, 240, 255, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-line': 'scanLine 8s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'data-stream': 'dataStream 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'flicker': 'flicker 0.15s infinite',
        'typing': 'typing 0.8s steps(1) infinite',
      },
      keyframes: {
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        dataStream: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        typing: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: '#00f0ff' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
};

export default config;
