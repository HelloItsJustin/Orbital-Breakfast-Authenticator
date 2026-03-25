'use client';

import { useEffect, useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import HUD from './HUD';

export default function SatelliteTracker() {
  const { activeSatellite, zenithWindow, authState, trackedCount } = useOBAStore();
  const [scanProgress, setScanProgress] = useState(0);
  const [scanObjects, setScanObjects] = useState(0);

  useEffect(() => {
    if (authState === 'TRACKING') {
      setScanProgress(0);
      setScanObjects(0);
      const interval = setInterval(() => {
        setScanProgress(p => {
          if (p >= 100) { clearInterval(interval); return 100; }
          return p + 2;
        });
        setScanObjects(o => Math.min(o + Math.floor(Math.random() * 800), 24847));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [authState]);

  return (
    <HUD
      title="Satellite Tracking"
      status={activeSatellite ? 'success' : authState === 'TRACKING' ? 'warning' : 'nominal'}
    >
      <div className="space-y-3">
        {/* Tracking Stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-void/50 rounded-sm p-2">
            <div className="font-mono text-[10px] text-ghost/50 uppercase">Objects Tracked</div>
            <div className="font-mono text-lg text-plasma-cyan glow-text-cyan">
              {authState === 'TRACKING' ? scanObjects.toLocaleString() : trackedCount > 0 ? '24,847' : '—'}
            </div>
          </div>
          <div className="bg-void/50 rounded-sm p-2">
            <div className="font-mono text-[10px] text-ghost/50 uppercase">Scan Status</div>
            <div className={`font-mono text-sm ${authState === 'TRACKING' ? 'text-solar-amber animate-pulse' : activeSatellite ? 'text-neon-green' : 'text-ghost/50'}`}>
              {authState === 'TRACKING' ? 'SCANNING...' : activeSatellite ? 'LOCKED' : 'STANDBY'}
            </div>
          </div>
        </div>

        {/* Scan Progress */}
        {authState === 'TRACKING' && (
          <div>
            <div className="flex justify-between font-mono text-[10px] text-ghost/60 mb-1">
              <span>Orbital Scan Progress</span>
              <span>{scanProgress}%</span>
            </div>
            <div className="h-1.5 bg-void rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-plasma-cyan to-neon-green transition-all duration-200"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Active Satellite */}
        {activeSatellite && (
          <div className="bg-void/50 rounded-sm p-3 border border-neon-green/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{activeSatellite.avatar}</span>
              <div>
                <div className="font-mono text-sm text-neon-green glow-text-green font-bold">
                  {activeSatellite.name}
                </div>
                <div className="font-mono text-[10px] text-ghost/50">{activeSatellite.designation}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1 font-mono text-[10px]">
              <div><span className="text-ghost/40">ORBIT:</span> <span className="text-starlight">{activeSatellite.orbitType}</span></div>
              <div><span className="text-ghost/40">ALT:</span> <span className="text-starlight">{activeSatellite.altitude} km</span></div>
              <div><span className="text-ghost/40">TYPE:</span> <span className="text-starlight">{activeSatellite.personality}</span></div>
              <div><span className="text-ghost/40">LINK:</span> <span className="text-neon-green">ACTIVE</span></div>
            </div>
          </div>
        )}

        {/* Zenith Window */}
        {zenithWindow && (
          <div className="bg-void/50 rounded-sm p-2">
            <div className="font-mono text-[10px] text-ghost/50 uppercase mb-1">Zenith Window</div>
            <div className="grid grid-cols-3 gap-1 font-mono text-[10px]">
              <div><span className="text-ghost/40">START:</span> <span className="text-plasma-cyan">{zenithWindow.windowStart}</span></div>
              <div><span className="text-ghost/40">END:</span> <span className="text-plasma-cyan">{zenithWindow.windowEnd}</span></div>
              <div><span className="text-ghost/40">ELEV:</span> <span className="text-neon-green">{zenithWindow.elevation.toFixed(1)}°</span></div>
            </div>
          </div>
        )}
      </div>
    </HUD>
  );
}
