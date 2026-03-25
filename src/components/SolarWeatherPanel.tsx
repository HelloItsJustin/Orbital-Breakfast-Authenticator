'use client';

import { useEffect, useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import HUD from './HUD';

export default function SolarWeatherPanel() {
  const { solarConditions, telemetry, updateTelemetry } = useOBAStore();
  const [tick, setTick] = useState(0);

  // Update telemetry every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      updateTelemetry();
      setTick(t => t + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, [updateTelemetry]);

  const isStorm = solarConditions?.status === 'SEVERE' || solarConditions?.status === 'STORM';

  return (
    <HUD
      title="Solar Weather Monitor"
      status={isStorm ? 'critical' : solarConditions ? 'nominal' : 'nominal'}
    >
      <div className="space-y-3">
        {/* Kp Index Gauge */}
        <div className="bg-void/50 rounded-sm p-2">
          <div className="flex justify-between items-center mb-1">
            <span className="font-mono text-[10px] text-ghost/50 uppercase">Kp Index</span>
            <span className={`font-mono text-sm font-bold ${isStorm ? 'text-alert-red glow-text-red' : 'text-neon-green glow-text-green'}`}>
              {solarConditions ? solarConditions.kpIndex.toFixed(1) : '—'}
            </span>
          </div>
          <div className="h-2 bg-void rounded-full overflow-hidden flex">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 border-r border-void/50 transition-all duration-500 ${
                  solarConditions && i < Math.ceil(solarConditions.kpIndex)
                    ? i < 3 ? 'bg-neon-green' : i < 6 ? 'bg-solar-amber' : 'bg-alert-red'
                    : 'bg-ghost/10'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between font-mono text-[8px] text-ghost/30 mt-0.5">
            <span>QUIET</span>
            <span>STORM</span>
            <span>EXTREME</span>
          </div>
        </div>

        {/* Solar Metrics Grid */}
        {solarConditions && (
          <div className="grid grid-cols-2 gap-2">
            <MetricBox
              label="Solar Wind"
              value={`${solarConditions.solarWindSpeed.toFixed(0)} km/s`}
              warn={solarConditions.solarWindSpeed > 500}
            />
            <MetricBox
              label="X-Ray Flux"
              value={solarConditions.xrayFlux}
              warn={solarConditions.xrayFlux.startsWith('X')}
            />
            <MetricBox
              label="IMF Bz"
              value={`${solarConditions.magneticFieldBz.toFixed(1)} nT`}
              warn={solarConditions.magneticFieldBz < -10}
            />
            <MetricBox
              label="Status"
              value={solarConditions.status}
              warn={isStorm}
            />
          </div>
        )}

        {/* Toast Safety Indicator */}
        <div className={`rounded-sm p-2 text-center font-mono text-xs font-bold tracking-wider ${
          solarConditions?.toastSafe
            ? 'bg-neon-green/10 text-neon-green border border-neon-green/30'
            : solarConditions
              ? 'bg-alert-red/10 text-alert-red border border-alert-red/30 animate-pulse'
              : 'bg-ghost/5 text-ghost/30 border border-ghost/10'
        }`}>
          {solarConditions?.toastSafe ? '☀ TOAST-SAFE CONDITIONS' : solarConditions ? '⚠ TOAST OPERATIONS SUSPENDED' : '— AWAITING DATA —'}
        </div>

        {/* Telemetry */}
        <div className="grid grid-cols-3 gap-1 font-mono text-[10px]">
          <div className="text-ghost/40">SIG: <span className="text-starlight">{telemetry.signalStrength.toFixed(1)}%</span></div>
          <div className="text-ghost/40">LAT: <span className="text-starlight">{telemetry.latency.toFixed(0)}ms</span></div>
          <div className="text-ghost/40">PWR: <span className="text-starlight">{telemetry.powerLevel.toFixed(1)}%</span></div>
        </div>
      </div>
    </HUD>
  );
}

function MetricBox({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="bg-void/50 rounded-sm p-2">
      <div className="font-mono text-[10px] text-ghost/50 uppercase">{label}</div>
      <div className={`font-mono text-sm ${warn ? 'text-alert-red' : 'text-starlight'}`}>
        {value}
      </div>
    </div>
  );
}
