'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface HUDProps {
  title: string;
  children: ReactNode;
  status?: 'nominal' | 'warning' | 'critical' | 'success';
  className?: string;
  compact?: boolean;
}

const statusColors = {
  nominal: { border: 'border-plasma-cyan/20', glow: 'shadow-glow-cyan', dot: 'bg-plasma-cyan', text: 'text-plasma-cyan' },
  warning: { border: 'border-solar-amber/30', glow: 'shadow-glow-amber', dot: 'bg-solar-amber', text: 'text-solar-amber' },
  critical: { border: 'border-alert-red/30', glow: 'shadow-glow-red', dot: 'bg-alert-red', text: 'text-alert-red' },
  success: { border: 'border-neon-green/30', glow: 'shadow-glow-green', dot: 'bg-neon-green', text: 'text-neon-green' },
};

export default function HUD({ title, children, status = 'nominal', className = '', compact = false }: HUDProps) {
  const colors = statusColors[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative corner-brackets ${className}`}
    >
      <div className={`${colors.border} border rounded-sm bg-deep-space/80 backdrop-blur-md overflow-hidden`}>
        {/* Header */}
        <div className={`flex items-center justify-between ${compact ? 'px-3 py-1.5' : 'px-4 py-2'} border-b ${colors.border} bg-nebula/40`}>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${colors.dot} animate-pulse`} />
            <h3 className={`font-mono text-xs font-semibold tracking-wider uppercase ${colors.text}`}>
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-ghost/30" />
            <div className="w-1 h-1 rounded-full bg-ghost/30" />
            <div className="w-1 h-1 rounded-full bg-ghost/30" />
            <span className="font-mono text-[10px] text-ghost/50 ml-1">
              {new Date().toISOString().substring(11, 19)}
            </span>
          </div>
        </div>
        {/* Content */}
        <div className={`${compact ? 'p-3' : 'p-4'} relative`}>
          <div className="data-flow-bg absolute inset-0 pointer-events-none opacity-30" />
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
