'use client';

import { useState, useCallback } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import HUD from './HUD';
import { motion } from 'framer-motion';

const BREAD_TYPES = [
  { name: 'Commercial White', threat: 'NONE', color: 'text-neon-green' },
  { name: 'Artisanal Sourdough', threat: 'LOW', color: 'text-neon-green' },
  { name: 'Heritage Wheat', threat: 'NONE', color: 'text-neon-green' },
  { name: 'Experimental Rye', threat: 'MODERATE', color: 'text-solar-amber' },
  { name: 'Classified Brioche', threat: 'CLASSIFIED', color: 'text-cosmic-purple' },
];

export default function BreadScanPanel() {
  const { breadScanned, setBreadScanned, breadType, setBreadType } = useOBAStore();
  const [scanning, setScanning] = useState(false);
  const [scanPhase, setScanPhase] = useState('');
  const [selectedBread, setSelectedBread] = useState<typeof BREAD_TYPES[0] | null>(null);

  const startScan = useCallback(() => {
    setScanning(true);
    const bread = BREAD_TYPES[Math.floor(Math.random() * BREAD_TYPES.length)];
    setSelectedBread(bread);
    setBreadType(bread.name);

    const phases = [
      'Initializing spectral scanner...',
      'Analyzing gluten matrix...',
      'Cross-referencing bread database...',
      'Measuring crumb density...',
      'Scanning for prohibited additives...',
      'Bread substrate: APPROVED',
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i >= phases.length) {
        clearInterval(interval);
        setScanning(false);
        setBreadScanned(true);
        return;
      }
      setScanPhase(phases[i]);
      i++;
    }, 600);
  }, [setBreadScanned, setBreadType]);

  return (
    <HUD
      title="Bread Scanner"
      status={breadScanned ? 'success' : 'nominal'}
      compact
    >
      <div className="space-y-3">
        {/* Bread Type Display */}
        {selectedBread && (
          <div className="bg-void/50 rounded-sm p-2">
            <div className="font-mono text-[10px] text-ghost/50 uppercase">Identified</div>
            <div className="font-mono text-sm text-starlight">{selectedBread.name}</div>
            <div className="font-mono text-[10px]">
              <span className="text-ghost/40">THREAT LEVEL: </span>
              <span className={selectedBread.color}>{selectedBread.threat}</span>
            </div>
          </div>
        )}

        {/* Scan Animation */}
        {scanning && (
          <div className="relative">
            {/* Toast visualization */}
            <div className="w-16 h-20 mx-auto bg-gradient-to-b from-solar-amber/20 to-solar-amber/5 border border-solar-amber/30 rounded-sm relative overflow-hidden">
              <motion.div
                className="absolute inset-x-0 h-0.5 bg-neon-green"
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
            <p className="font-mono text-[10px] text-solar-amber text-center mt-2 animate-pulse">
              {scanPhase}
            </p>
          </div>
        )}

        {/* Scan Button */}
        {!breadScanned && !scanning && (
          <button
            onClick={startScan}
            className="w-full py-2 rounded-sm font-mono text-xs tracking-wider uppercase
              bg-solar-amber/10 text-solar-amber border border-solar-amber/30 
              hover:bg-solar-amber/20 transition-all cursor-pointer"
          >
            🍞 SCAN BREAD SUBSTRATE
          </button>
        )}

        {/* Scanned Badge */}
        {breadScanned && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-neon-green/10 border border-neon-green/30 rounded-sm p-2 text-center"
          >
            <span className="font-mono text-xs text-neon-green font-bold">✓ BREAD AUTHENTICATED</span>
          </motion.div>
        )}

        {/* Composition bars */}
        {breadScanned && (
          <div className="space-y-1">
            {[
              { label: 'Flour', value: 65 },
              { label: 'Water', value: 30 },
              { label: 'Yeast', value: 3 },
              { label: 'Mystery', value: 2 },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-ghost/50 w-14">{item.label}</span>
                <div className="flex-1 h-1 bg-void rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-solar-amber/60"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </div>
                <span className="font-mono text-[10px] text-ghost/40 w-8 text-right">{item.value}%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </HUD>
  );
}
