'use client';

import { useEffect, useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import HUD from './HUD';
import { PROCESSING_MESSAGES } from '@/data/errorMessages';

export default function StatusPanel() {
  const { authState, runCount, demoMode, activeSatellite, solarConditions, biometricValidated, breadScanned } = useOBAStore();
  const [currentMsg, setCurrentMsg] = useState(0);
  const [systemTime, setSystemTime] = useState('');

  // Rolling processing messages during active states
  useEffect(() => {
    if (authState === 'TRACKING' || authState === 'NEGOTIATION') {
      const interval = setInterval(() => {
        setCurrentMsg(i => (i + 1) % PROCESSING_MESSAGES.length);
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [authState]);

  // Live system clock
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemTime(new Date().toISOString().replace('T', ' ').substring(0, 23));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const stateLabels: Record<string, { text: string; color: string }> = {
    IDLE: { text: 'AWAITING INPUT', color: 'text-ghost/60' },
    TRACKING: { text: 'SATELLITE TRACKING', color: 'text-solar-amber animate-pulse' },
    NEGOTIATION: { text: 'AI NEGOTIATION', color: 'text-cosmic-purple animate-pulse' },
    FAILURE: { text: 'AUTH DENIED', color: 'text-alert-red' },
    SUCCESS: { text: 'AUTH GRANTED', color: 'text-neon-green' },
    REPORT: { text: 'REPORT VIEW', color: 'text-plasma-cyan' },
  };

  const currentState = stateLabels[authState] || stateLabels.IDLE;

  // Checklist items
  const checks = [
    { label: 'Satellite Link', done: !!activeSatellite, active: authState === 'TRACKING' },
    { label: 'Solar Clearance', done: solarConditions?.toastSafe === true, active: authState === 'TRACKING' },
    { label: 'Biometric Scan', done: biometricValidated, active: false },
    { label: 'Bread Analysis', done: breadScanned, active: false },
    { label: 'AI Negotiation', done: authState === 'SUCCESS' || authState === 'REPORT', active: authState === 'NEGOTIATION' },
    { label: 'Authorization', done: authState === 'SUCCESS' || authState === 'REPORT', active: authState === 'NEGOTIATION' },
  ];

  return (
    <HUD title="System Status" status={authState === 'FAILURE' ? 'critical' : authState === 'SUCCESS' ? 'success' : 'nominal'} compact>
      <div className="space-y-3">
        {/* System State */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-ghost/50">FSM STATE</span>
          <span className={`font-mono text-xs font-bold tracking-wider ${currentState.color}`}>
            {currentState.text}
          </span>
        </div>

        {/* System Clock */}
        <div className="bg-void/50 rounded-sm p-2 text-center">
          <div className="font-mono text-[10px] text-ghost/40">SYSTEM TIME (UTC)</div>
          <div className="font-mono text-sm text-plasma-cyan glow-text-cyan tracking-widest">
            {systemTime}
          </div>
        </div>

        {/* Authorization Checklist */}
        <div className="space-y-1">
          <div className="font-mono text-[10px] text-ghost/50 uppercase mb-1">Auth Checklist</div>
          {checks.map((check) => (
            <div key={check.label} className="flex items-center gap-2 font-mono text-[11px]">
              <span className={`w-3 h-3 rounded-sm border flex items-center justify-center text-[8px]
                ${check.done ? 'border-neon-green/50 bg-neon-green/10 text-neon-green' :
                  check.active ? 'border-solar-amber/50 bg-solar-amber/10 text-solar-amber animate-pulse' :
                  'border-ghost/20 text-ghost/20'}`}>
                {check.done ? '✓' : check.active ? '◌' : '—'}
              </span>
              <span className={check.done ? 'text-neon-green' : check.active ? 'text-solar-amber' : 'text-ghost/40'}>
                {check.label}
              </span>
            </div>
          ))}
        </div>

        {/* Processing Status */}
        {(authState === 'TRACKING' || authState === 'NEGOTIATION') && (
          <div className="bg-void/50 rounded-sm p-2">
            <div className="font-mono text-[10px] text-solar-amber/80 truncate">
              ◈ {PROCESSING_MESSAGES[currentMsg]}
            </div>
          </div>
        )}

        {/* Demo Mode Indicator */}
        <div className="flex items-center justify-between pt-1 border-t border-ghost/5">
          <span className="font-mono text-[10px] text-ghost/30">DEMO MODE</span>
          <span className={`font-mono text-[10px] ${demoMode ? 'text-neon-green' : 'text-ghost/30'}`}>
            {demoMode ? 'ACTIVE' : 'OFF'} | RUN #{runCount}
          </span>
        </div>
      </div>
    </HUD>
  );
}
