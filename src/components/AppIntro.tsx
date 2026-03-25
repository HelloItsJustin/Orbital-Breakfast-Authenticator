'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

export default function AppIntro({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const onCompleteRef = useRef(onComplete);
  
  // Keep the ref updated with the latest function, but don't re-run the timer effect if it changes
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // Stage the animation timings - only run once on mount
    const timers = [
      setTimeout(() => setStep(1), 500),  // Asteroids enter
      setTimeout(() => setStep(2), 2000), // Collision point
      setTimeout(() => setStep(3), 2200), // Logo reveal
      setTimeout(() => setStep(4), 4500), // Fade everything
      setTimeout(() => onCompleteRef.current(), 5200)
    ];
    return () => timers.forEach(clearTimeout);
  }, []); // Run ONLY once on mount

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCompleteRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      className="fixed inset-0 z-[100] bg-void flex items-center justify-center overflow-hidden font-display"
    >
      {/* Background Starscape */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 3 + 's'
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {step < 4 && (
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Left Asteroid On Screen Approaching from Left Margin Index , At a center position*/}
            <motion.div
              initial={{ x: '-100vw', rotate: -45, scale: 1.5 }}
              animate={step >= 1 ? { x: step >= 2 ? '0vw' : '-10vw', rotate: 0 } : {}}
              transition={{ duration: step >= 2 ? 0.2 : 1.5, ease: "easeOut" }}
              className="absolute z-20"
            >
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-gray-600 to-void shadow-[0_0_50px_rgba(255,100,0,0.2)] relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#fff,transparent)]" />
                <div className="absolute top-4 left-6 w-8 h-8 rounded-full bg-black/40 blur-sm" />
                <div className="absolute bottom-8 right-12 w-12 h-12 rounded-full bg-black/30 blur-md" />
              </div>
            </motion.div>

            {/* Right Asteroid On Screen Approaching from Right Margin Index, At a center position*/}
            <motion.div
              initial={{ x: '100vw', rotate: 45, scale: 1.2 }}
              animate={step >= 1 ? { x: step >= 2 ? '0vw' : '10vw', rotate: 0 } : {}}
              transition={{ duration: step >= 2 ? 0.2 : 1.5, ease: "easeOut" }}
              className="absolute z-20"
            >
              <div className="w-24 h-24 md:w-40 md:h-40 rounded-full bg-gradient-to-bl from-gray-500 to-void shadow-[0_0_40px_rgba(0,150,255,0.2)] relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_70%_30%,#fff,transparent)]" />
                <div className="absolute top-8 right-6 w-6 h-6 rounded-full bg-black/40 blur-sm" />
                <div className="absolute bottom-10 left-8 w-10 h-10 rounded-full bg-black/30 blur-md" />
              </div>
            </motion.div>

            {/* Collision Flash which includes a bright explosion effect upon Collision */}
            {step === 2 && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 20, opacity: 1 }}
                className="absolute inset-0 z-30 bg-white"
              />
            )}

            {/* Post-Collision Debris & Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={step >= 3 ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="z-40 text-center"
            >
              <h1 className="text-5xl md:text-8xl font-bold text-white tracking-widest uppercase glow-text-cyan flex flex-col items-center">
                <span className="text-sm md:text-xl font-mono text-plasma-cyan tracking-[0.5em] mb-4">ORBITAL</span>
                BREAKFAST
                <span className="text-xl md:text-3xl font-mono text-ghost tracking-[0.3em] mt-2 italic">AUTHENTICATOR</span>
              </h1>
              
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="h-px bg-gradient-to-r from-transparent via-plasma-cyan/30 to-transparent my-8" 
              />
              
              <div className="flex justify-center gap-12 font-mono text-[10px] text-plasma-cyan/60 tracking-widest uppercase">
                <motion.span animate={{ opacity: [0, 1] }} transition={{ delay: 1.5 }}>&gt; Core Initialized</motion.span>
                <motion.span animate={{ opacity: [0, 1] }} transition={{ delay: 1.8 }}>&gt; Uplink Secure</motion.span>
                <motion.span animate={{ opacity: [0, 1] }} transition={{ delay: 2.1 }}>&gt; Breakfast Ready</motion.span>
              </div>
            </motion.div>

            {/* Shockwave Rings */}
            {step >= 2 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0.8 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ duration: 2, delay: i * 0.2, ease: "easeOut" }}
                    className="absolute w-64 h-64 border-2 border-plasma-cyan rounded-full"
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* Manual Skip Button */}
      <button 
        onClick={() => onCompleteRef.current()}
        className="absolute bottom-8 right-8 z-[110] font-mono text-[10px] text-ghost/20 hover:text-plasma-cyan transition-colors tracking-widest uppercase border border-ghost/10 px-3 py-1 hover:border-plasma-cyan/40"
      >
        Skip Sequence // ESC
      </button>
    </motion.div>
  );
}
