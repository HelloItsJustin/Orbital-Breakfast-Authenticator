'use client';

import { useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import HUD from './HUD';
import { motion } from 'framer-motion';

export default function BiometricPanel() {
  const { smileCoefficient, setSmileCoefficient, biometricValidated, setBiometricValidated } = useOBAStore();
  const [scanning, setScanning] = useState(false);
  const handleScan = () => {
    const { runCount } = useOBAStore.getState();
    const isDivineRun = runCount === 3;
    
    setScanning(true);
    let current = 0;
    const target = isDivineRun ? 1.0 : (0.7 + Math.random() * 0.25);
    
    if (isDivineRun) {
      useOBAStore.getState().addTerminalLine('SCRIBNER-LEVEL GRATITUDE DETECTED. SMILE RADIANCE EXCEEDING INSTRUMENT LIMITS.', 'warning');
    }

    const interval = setInterval(() => {
      current += 0.02;
      if (current >= target) {
        current = target;
        clearInterval(interval);
        setScanning(false);
        setBiometricValidated(true);
      }
      setSmileCoefficient(current);
    }, 30);
  };

  return (
    <HUD
      title="Biometric Validation"
      status={biometricValidated ? 'success' : 'nominal'}
      compact
    >
      <div className="space-y-3">
        {/* Smile Coefficient Display */}
        <div className="text-center">
          <div className="font-mono text-[10px] text-ghost/50 uppercase mb-1">Smile Coefficient</div>
          <div className={`font-mono text-3xl font-bold ${
            smileCoefficient >= 0.847 ? 'text-neon-green glow-text-green' :
            smileCoefficient > 0 ? 'text-solar-amber glow-text-amber' : 'text-ghost/30'
          }`}>
            {smileCoefficient.toFixed(3)}
          </div>
          <div className="font-mono text-[10px] text-ghost/40 mt-0.5">
            THRESHOLD: 0.847
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="h-2 bg-void rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${smileCoefficient >= 0.847 ? 'bg-neon-green' : 'bg-solar-amber'}`}
              animate={{ width: `${smileCoefficient * 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          {/* Threshold marker */}
          <div
            className="absolute top-0 h-2 w-px bg-alert-red"
            style={{ left: '84.7%' }}
          />
        </div>

        {/* Scan Button */}
        {!biometricValidated && (
          <button
            onClick={handleScan}
            disabled={scanning}
            className={`w-full py-2 rounded-sm font-mono text-xs tracking-wider uppercase transition-all
              ${scanning
                ? 'bg-solar-amber/20 text-solar-amber border border-solar-amber/30 cursor-wait'
                : 'bg-plasma-cyan/10 text-plasma-cyan border border-plasma-cyan/30 hover:bg-plasma-cyan/20 cursor-pointer'
              }`}
          >
            {scanning ? '🔍 SCANNING FACE...' : '😊 INITIATE SMILE SCAN'}
          </button>
        )}

        {/* Validated Badge */}
        {biometricValidated && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-neon-green/10 border border-neon-green/30 rounded-sm p-2 text-center"
          >
            <span className="font-mono text-xs text-neon-green font-bold">✓ BIOMETRIC VALIDATED</span>
          </motion.div>
        )}

        {/* Face Grid Visualization */}
        <div className="relative w-full aspect-square max-w-[120px] mx-auto opacity-40">
          <div className="absolute inset-0 border border-plasma-cyan/20 rounded-sm">
            {/* Face detection grid */}
            <div className="absolute inset-2 border border-dashed border-plasma-cyan/15 rounded-sm" />
            <div className="absolute top-1/4 left-1/3 w-2 h-1 border border-plasma-cyan/30 rounded-full" />
            <div className="absolute top-1/4 right-1/3 w-2 h-1 border border-plasma-cyan/30 rounded-full" />
            <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-4 h-2 border-b border-plasma-cyan/30 rounded-b-full" />
          </div>
        </div>
      </div>
    </HUD>
  );
}
