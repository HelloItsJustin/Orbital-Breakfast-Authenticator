'use client';

import { useOBAStore } from '@/store/useOBAStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function PersonaIntro() {
  const { authState, activeSatellite } = useOBAStore();

  if (authState !== 'PERSONA_INTRO' || !activeSatellite) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/90 backdrop-blur-lg overflow-hidden"
      >
        {/* Massive background glow colored by the satellite */}
        <motion.div 
           initial={{ scale: 0.5, opacity: 0 }}
           animate={{ scale: 2, opacity: 0.15 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="absolute w-[800px] h-[800px] rounded-full blur-[100px]"
           style={{ backgroundColor: activeSatellite.color }}
        />

        <div className="relative z-10 text-center flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.2, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.2 }}
            className="text-8xl md:text-[180px] mb-8"
            style={{ filter: `drop-shadow(0 0 40px ${activeSatellite.color})` }}
          >
            {activeSatellite.avatar}
          </motion.div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.6, ease: "circOut" }}
            className="h-[2px] bg-white mb-6"
            style={{ boxShadow: `0 0 15px ${activeSatellite.color}` }}
          />

          <motion.h2 
            initial={{ opacity: 0, letterSpacing: "-0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-display font-bold text-white uppercase mb-4"
            style={{ textShadow: `0 0 30px ${activeSatellite.color}, 0 0 10px #ffffff` }}
          >
            {activeSatellite.name}
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex flex-col items-center gap-3 mt-4"
          >
            <div 
              className="px-6 py-2 border-2 rounded-sm text-sm font-bold tracking-widest bg-black/50" 
              style={{ borderColor: activeSatellite.color, color: activeSatellite.color, boxShadow: `inset 0 0 10px ${activeSatellite.color}40` }}
            >
              CLASS: {activeSatellite.personality}
            </div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 1.5 }}
              className="px-4 py-1.5 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-[0_0_20px_#ffffff]"
            >
              {activeSatellite.personality === 'Aggressive-Alpha' ? 'LEGENDARY' : 
               activeSatellite.personality === 'Anxious-Passive' ? 'RARE' : 'EPIC'} 
              {' '}SIGNATURE
            </motion.div>

            <div className="text-ghost/80 font-mono text-xs">
              MKN: {activeSatellite.designation} {'//'} ALT: {activeSatellite.altitude}km
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
