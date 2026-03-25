'use client';

import { useEffect, useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import { motion } from 'framer-motion';

export default function SystemStatusFooter() {
  const { runCount, authState } = useOBAStore();
  const [uptime, setUptime] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => setUptime(u => u + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUptime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const telemetry = [
    "ORBIT_STABILITY: NOMINAL",
    `AUTH_QUEUE: 0.000${Math.floor(Math.random() * 9)}s`,
    "SOLAR_STORM_PROBABILITY: 0.04%",
    "ENCRYPTION: QUANTUM_RSA_4096",
    `CURRENT_RUN: v${runCount}.demo`,
    "SATELLITE_HEALTH: 100%",
    "BREAD_SUBSTRATE_INTERFERENCE: < 0.002",
    "GLOBAL_SYNC: SYNCED_TO_ATOMIC_CLOCK",
    "VOID_DAMPENING: ACTIVE",
    "PLASMA_INTERNALS: STABLE"
  ];

  return (
    <div className="w-full bg-void/90 border-t border-plasma-cyan/20 backdrop-blur-md h-12 flex items-center px-6 relative overflow-hidden">
      {/* Background glow pulse */}
      <motion.div 
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 bg-plasma-cyan/5"
      />

      {/* Connection Status */}
      <div className="flex items-center gap-4 shrink-0 mr-8 z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neon-green glow-text-green animate-pulse" />
          <span className="font-mono text-[10px] text-neon-green font-bold tracking-widest uppercase">Live Uplink</span>
        </div>
        <div className="h-4 w-px bg-plasma-cyan/20" />
        <div className="font-mono text-[10px] text-ghost/50 uppercase">
          Uptime: <span className="text-plasma-cyan">{formatUptime(uptime)}</span>
        </div>
      </div>

      {/* Scrolling Ticker */}
      <div className="flex-1 relative overflow-hidden h-full flex items-center">
        <motion.div 
          animate={{ x: [0, -2000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap flex gap-16"
        >
          {[...telemetry, ...telemetry].map((item, i) => (
            <span key={i} className="font-mono text-[9px] text-plasma-cyan/40 tracking-[0.2em] font-medium uppercase">
              {item}
            </span>
          ))}
        </motion.div>
        
        {/* Gradient fades for ticker */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent z-10" />
      </div>

      {/* System Run Status */}
      <div className="shrink-0 ml-8 flex items-center gap-6 z-10">
        <div className="font-mono text-[10px] flex flex-col items-end">
          <span className="text-ghost/40 text-[8px] leading-tight">DEMO_STATE</span>
          <span className="text-solar-amber font-bold leading-tight uppercase tracking-widest">{authState.replace('_', ' ')}</span>
        </div>
        <div className="h-6 w-px bg-plasma-cyan/10" />
        <div className="font-mono text-[10px] flex flex-col items-end">
          <span className="text-ghost/40 text-[8px] leading-tight">ORBIT_CYCLE</span>
          <span className="text-plasma-cyan font-bold leading-tight">#RUN_0.00{runCount}</span>
        </div>
      </div>

      {/* Subtle Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <div className="scanline h-[2px] w-full bg-white absolute top-0" />
      </div>
    </div>
  );
}
