'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'cyan' | 'green' | 'red' | 'amber' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  pulse?: boolean;
  className?: string;
}

const variants = {
  cyan: {
    bg: 'bg-plasma-cyan/10',
    border: 'border-plasma-cyan/50',
    text: 'text-plasma-cyan',
    hover: 'hover:bg-plasma-cyan/20 hover:border-plasma-cyan/80',
    shadow: 'hover:shadow-glow-cyan',
    glow: 'glow-text-cyan',
  },
  green: {
    bg: 'bg-neon-green/10',
    border: 'border-neon-green/50',
    text: 'text-neon-green',
    hover: 'hover:bg-neon-green/20 hover:border-neon-green/80',
    shadow: 'hover:shadow-glow-green',
    glow: 'glow-text-green',
  },
  red: {
    bg: 'bg-alert-red/10',
    border: 'border-alert-red/50',
    text: 'text-alert-red',
    hover: 'hover:bg-alert-red/20 hover:border-alert-red/80',
    shadow: 'hover:shadow-glow-red',
    glow: 'glow-text-red',
  },
  amber: {
    bg: 'bg-solar-amber/10',
    border: 'border-solar-amber/50',
    text: 'text-solar-amber',
    hover: 'hover:bg-solar-amber/20 hover:border-solar-amber/80',
    shadow: 'hover:shadow-glow-amber',
    glow: 'glow-text-amber',
  },
  purple: {
    bg: 'bg-cosmic-purple/10',
    border: 'border-cosmic-purple/50',
    text: 'text-cosmic-purple',
    hover: 'hover:bg-cosmic-purple/20 hover:border-cosmic-purple/80',
    shadow: 'hover:shadow-glow-purple',
    glow: 'glow-text-purple',
  },
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-8 py-4 text-base',
};

export default function GlowButton({ 
  children, onClick, variant = 'cyan', size = 'md', disabled = false, pulse = false, className = '' 
}: GlowButtonProps) {
  const v = variants[variant];

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`
        relative font-mono font-semibold tracking-wider uppercase
        ${v.bg} ${v.border} border rounded-sm ${v.text}
        ${disabled ? 'opacity-30 cursor-not-allowed' : `cursor-pointer ${v.hover} ${v.shadow}`}
        ${sizes[size]}
        ${pulse && !disabled ? 'animate-glow-pulse' : ''}
        transition-all duration-300
        ${className}
      `}
    >
      {/* Inner glow line */}
      {!disabled && (
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-50" />
      )}
      {children}
    </motion.button>
  );
}
