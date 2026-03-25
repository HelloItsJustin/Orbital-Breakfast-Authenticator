'use client';

import { useOBAStore } from '@/store/useOBAStore';
import { motion, AnimatePresence } from 'framer-motion';
import GlowButton from './GlowButton';

export default function PremiumPrompt() {
  const { authState, setAuthState, resetAuthorization, addTerminalLine } = useOBAStore();

  if (authState !== 'PREMIUM_PROMPT') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="max-w-md w-full border-2 border-solar-amber/50 bg-deep-space rounded-sm p-6 shadow-[0_0_30px_rgba(255,170,0,0.15)] corner-brackets relative overflow-hidden"
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-solar-amber/5 to-transparent pointer-events-none" />

          <div className="text-center mb-6 relative z-10">
            <h2 className="font-display text-2xl font-bold text-solar-amber glow-text-amber mb-2 truncate">
              VIP SUBSCRIPTION REQUIRED
            </h2>
            <div className="w-16 h-1 bg-solar-amber/30 mx-auto my-4" />
            <p className="font-mono text-xs text-ghost/80 leading-relaxed">
              All free-tier satellites are currently busy crypto-mining. 
              To proceed with toast authorization, you must upgrade to the 
              <strong> Cosmic Vanguard Pass</strong>.
            </p>
            
            <div className="my-6 p-4 border border-solar-amber/20 bg-solar-amber/5 rounded-sm">
              <div className="text-sm font-mono text-solar-amber mb-1">COSMIC VANGUARD PASS</div>
              <div className="text-2xl font-display font-bold text-white mb-2">$8,999.00 <span className="text-xs text-ghost/50">/ mo</span></div>
              <ul className="text-[10px] font-mono text-ghost/60 text-left space-y-1.5 list-disc list-inside">
                <li>Priority Toast Authorization</li>
                <li>Manual Satellite Piloting Hijack</li>
                <li>Exclusive Platinum GUI Colors</li>
              </ul>
            </div>
            
            <p className="font-mono text-[10px] text-ghost/40 mb-2">
              (Due to high demand, you must manually pilot the satellite to a targeted secure transmission zone.)
            </p>
          </div>

          <div className="space-y-3 relative z-10">
            <GlowButton
              variant="amber"
              className="w-full text-xs font-bold py-3"
              onClick={() => {
                addTerminalLine('PAYMENT ACCEPTED. INITIATING MANUAL OVERRIDE PROTOCOL.', 'success');
                addTerminalLine('USE ARROW KEYS OR WASD TO PILOT SATELLITE TO SECURE ZONE.', 'warning');
                setAuthState('MINIGAME');
              }}
              pulse
            >
              💸 PURCHASE VIP & PILOT SATELLITE
            </GlowButton>
            
            <button
              onClick={resetAuthorization}
              className="w-full py-2 font-mono text-xs text-ghost/50 hover:text-white transition-colors"
            >
              NO THANKS, I'LL EAT UNTOASTED BREAD
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
