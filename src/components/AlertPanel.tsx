'use client';

import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AlertPanelProps {
  type: 'warning' | 'error' | 'success' | 'info';
  title: string;
  message: string;
  visible: boolean;
  onDismiss?: () => void;
  code?: string;
}

const alertStyles = {
  warning: {
    bg: 'bg-solar-amber/5',
    border: 'border-solar-amber/40',
    title: 'text-solar-amber',
    icon: '⚠',
    glowClass: 'glow-text-amber',
  },
  error: {
    bg: 'bg-alert-red/5',
    border: 'border-alert-red/40',
    title: 'text-alert-red',
    icon: '✖',
    glowClass: 'glow-text-red',
  },
  success: {
    bg: 'bg-neon-green/5',
    border: 'border-neon-green/40',
    title: 'text-neon-green',
    icon: '✓',
    glowClass: 'glow-text-green',
  },
  info: {
    bg: 'bg-plasma-cyan/5',
    border: 'border-plasma-cyan/40',
    title: 'text-plasma-cyan',
    icon: 'ℹ',
    glowClass: 'glow-text-cyan',
  },
};

export default function AlertPanel({ type, title, message, visible, onDismiss, code }: AlertPanelProps) {
  const styles = alertStyles[type];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.3 }}
          className={`${styles.bg} ${styles.border} border rounded-sm p-4 alert-flicker`}
        >
          <div className="flex items-start gap-3">
            <span className={`text-2xl ${styles.title} ${styles.glowClass}`}>{styles.icon}</span>
            <div className="flex-1 min-w-0">
              <h4 className={`font-mono text-sm font-bold tracking-wider ${styles.title} ${styles.glowClass} mb-1`}>
                {title}
              </h4>
              <p className="text-ghost text-xs leading-relaxed">{message}</p>
              {code && (
                <p className="font-mono text-[10px] text-ghost/40 mt-2">
                  ERROR CODE: {code}
                </p>
              )}
            </div>
            {onDismiss && (
              <button
                onClick={onDismiss}
                className={`${styles.title} hover:opacity-80 text-xs font-mono`}
              >
                [×]
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
