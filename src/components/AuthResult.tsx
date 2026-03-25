'use client';

import { useOBAStore } from '@/store/useOBAStore';
import { motion } from 'framer-motion';
import { getRandomError } from '@/data/errorMessages';
import { useEffect, useState } from 'react';
import GlowButton from './GlowButton';

export default function AuthResult() {
  const { authState, setAuthState, resetAuthorization, startAuthorization, activeSatellite } = useOBAStore();
  const [error, setError] = useState<ReturnType<typeof getRandomError> | null>(null);
  const [authCode, setAuthCode] = useState('');
  const [showToast, setShowToast] = useState(false);
  const smileCoefficient = useOBAStore((s) => s.smileCoefficient);
  const isGolden = smileCoefficient >= 0.98;

  useEffect(() => {
    if (authState === 'FAILURE') {
      setError(getRandomError());
    } else if (authState === 'SUCCESS') {
      setAuthCode(`CTL-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 99999).toString().padStart(5, '0')}`);
      setTimeout(() => setShowToast(true), 500);
    }
  }, [authState]);

  if (authState !== 'FAILURE' && authState !== 'SUCCESS') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/90 backdrop-blur-sm"
    >
      {authState === 'FAILURE' && error && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="max-w-lg w-full mx-4 bg-deep-space border border-alert-red/40 rounded-sm overflow-hidden"
        >
          {/* Red pulse header */}
          <div className="bg-alert-red/10 border-b border-alert-red/30 px-6 py-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-4 h-4 rounded-full bg-alert-red shadow-glow-red"
              />
              <h2 className="font-mono text-xl font-bold text-alert-red glow-text-red tracking-wider">
                AUTHORIZATION DENIED
              </h2>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <h3 className="font-mono text-sm text-alert-red font-bold mb-2">{error.title}</h3>
              <p className="text-ghost text-sm leading-relaxed">{error.message}</p>
            </div>

            <div className="bg-void/80 rounded-sm p-3 font-mono text-[10px] text-ghost/40">
              <div>ERROR CODE: {error.code}</div>
              <div>TIMESTAMP: {new Date().toISOString()}</div>
              <div>SATELLITE: {activeSatellite?.name || 'UNKNOWN'}</div>
              <div>DISPOSITION: DENIED WITH EXTREME PREJUDICE</div>
            </div>

            <div className="flex gap-3">
              <GlowButton variant="cyan" onClick={() => { resetAuthorization(); startAuthorization(); }} className="flex-1">
                ↺ RETRY AUTHORIZATION
              </GlowButton>
              <GlowButton variant="red" onClick={resetAuthorization} className="flex-1">
                ✕ ABANDON TOAST
              </GlowButton>
            </div>
          </div>
        </motion.div>
      )}

      {authState === 'SUCCESS' && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className={`max-w-lg w-full mx-4 bg-deep-space border rounded-sm overflow-hidden ${
            isGolden ? 'border-solar-amber/60 shadow-[0_0_40px_rgba(255,170,0,0.2)]' : 'border-neon-green/40'
          }`}
        >
          {/* Green success header */}
          <div className={`${isGolden ? 'bg-solar-amber/10 border-solar-amber/30' : 'bg-neon-green/10 border-neon-green/30'} border-b px-6 py-4`}>
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`w-4 h-4 rounded-full ${isGolden ? 'bg-solar-amber shadow-glow-amber' : 'bg-neon-green shadow-glow-green'}`}
              />
              <h2 className={`font-mono text-xl font-bold tracking-wider ${isGolden ? 'text-solar-amber glow-text-amber' : 'text-neon-green glow-text-green'}`}>
                {isGolden ? 'DIVINE GOLDEN TOAST' : 'TOAST AUTHORIZED'}
              </h2>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Toast Animation */}
            {showToast && (
              <div className="flex justify-center py-4">
                <motion.div
                  className="text-7xl"
                  initial={{ y: 100, opacity: 0, rotate: -10 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ type: 'spring', damping: 8, stiffness: 100 }}
                  style={isGolden ? { filter: 'drop-shadow(0 0 20px #ffaa00) sepia(1) saturate(5) hue-rotate(-10deg)' } : {}}
                >
                  {isGolden ? '✨🍞✨' : '🍞'}
                </motion.div>
              </div>
            )}

            <div className="text-center">
              <p className={`${isGolden ? 'text-solar-amber' : 'text-neon-green'} font-mono text-sm mb-1`}>
                {isGolden ? 'Universal Benevolence License Issued' : 'Cosmic Toast License Issued'}
              </p>
              <p className="font-mono text-xl text-starlight font-bold tracking-widest">{authCode}</p>
            </div>

            <div className="bg-void/80 rounded-sm p-3 font-mono text-[10px] text-ghost/40">
              <div>LICENSE TYPE: {isGolden ? 'Celestial Golden Toast (Category S-1)' : 'Standard Toast (Category B-2)'}</div>
              <div>ISSUED: {new Date().toISOString()}</div>
              <div>EXPIRES: {isGolden ? 'NEVER (Eternal Decree)' : new Date(Date.now() + 240000).toISOString()}</div>
              <div>SATELLITE: {isGolden ? 'UNITED TRIAD RESONANCE' : activeSatellite?.name || 'UNKNOWN'}</div>
              <div>BROWNING LEVEL: {isGolden ? 'Divine Perfection' : 'Authorized up to 5.0 / 7.0'}</div>
              <div>STATUS: {isGolden ? 'UNIVERSE BENT TO YOUR WILL' : 'PROVISIONALLY APPROVED'}</div>
            </div>

            <div className="flex gap-3">
              <GlowButton variant="green" onClick={() => setAuthState('REPORT')} className="flex-1">
                📄 VIEW COMPLIANCE REPORT
              </GlowButton>
              <GlowButton variant="cyan" onClick={resetAuthorization} className="flex-1">
                ✓ COMPLETE
              </GlowButton>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
