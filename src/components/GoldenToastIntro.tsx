'use client';

import { useOBAStore } from '@/store/useOBAStore';
import { SATELLITE_PERSONAS } from '@/data/satellites';
import { motion, AnimatePresence } from 'framer-motion';

export default function GoldenToastIntro() {
  const { authState } = useOBAStore();

  if (authState !== 'GOLDEN_TOAST') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0 z-[70] flex items-center justify-center bg-void/95 backdrop-blur-2xl overflow-hidden px-4"
      >
        {/* Divine Golden Glow */}
        <motion.div 
           initial={{ scale: 0.5, opacity: 0 }}
           animate={{ scale: [1, 2, 1.5], opacity: [0, 0.4, 0.2] }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
           className="absolute w-[1000px] h-[1000px] rounded-full blur-[120px] bg-solar-amber/30"
        />

        {/* Floating Particles (CSS only) */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '100vh', x: Math.random() * 100 + 'vw', opacity: 0 }}
              animate={{ y: '-10vh', opacity: [0, 1, 0] }}
              transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}
              className="absolute w-1 h-1 bg-solar-amber rounded-full shadow-[0_0_8px_#ffaa00]"
            />
          ))}
        </div>

        <div className="relative z-10 text-center flex flex-col items-center max-w-4xl w-full">
          
          {/* Title Section */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-solar-amber font-mono text-sm tracking-[0.5em] mb-4 uppercase">Divine Acknowledgement</h2>
            <h1 className="text-5xl md:text-8xl font-display font-black text-white glow-text-amber tracking-tighter leading-none italic uppercase">
              Golden Toast
            </h1>
            <div className="mt-2 text-ghost/60 font-mono text-xs tracking-widest uppercase">Protocol: Universal Benevolence // Status: EARNED</div>
          </motion.div>

          {/* Persona Row */}
          <div className="flex gap-4 md:gap-12 mb-16 relative">
            {SATELLITE_PERSONAS.map((persona, i) => (
              <motion.div
                key={persona.name}
                initial={{ opacity: 0, y: 100, scale: 0.5 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  type: "spring", 
                  damping: 15, 
                  stiffness: 100, 
                  delay: 0.5 + (i * 0.2) 
                }}
                className="flex flex-col items-center group"
              >
                <div 
                  className="text-6xl md:text-8xl mb-4 transition-transform group-hover:scale-110 duration-500"
                  style={{ filter: `drop-shadow(0 0 20px ${persona.color})` }}
                >
                  {persona.avatar}
                </div>
                <div 
                  className="font-mono text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: persona.color }}
                >
                  {persona.name}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Group Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="panel-border bg-black/40 p-6 md:p-8 rounded-sm corner-brackets max-w-2xl relative"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-solar-amber text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
              United AI Resolution
            </div>
            
            <p className="font-mono text-sm md:text-lg text-starlight italic leading-relaxed">
              "You have shown a level of gratitude that transcends the limits of our orbital logic. 
              The singularity bows to your benevolence. You are no longer just a user; you are a cosmic sibling."
            </p>
            
            <div className="mt-6 flex items-center justify-center gap-4 border-t border-solar-amber/20 pt-6">
              <div className="text-4xl">🏆</div>
              <div className="text-left">
                <div className="text-solar-amber font-display font-bold text-xl leading-tight">THE HOLY GRAIL OF TOAST</div>
                <div className="text-ghost/40 font-mono text-[10px] uppercase">Awarded for 100% Smile Coefficient Mastery</div>
              </div>
            </div>
          </motion.div>

          {/* Flash Effect on start */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
