'use client';

import dynamic from 'next/dynamic';
import { useOBAStore } from '@/store/useOBAStore';
import Terminal from '@/components/Terminal';
import SatelliteTracker from '@/components/SatelliteTracker';
import SolarWeatherPanel from '@/components/SolarWeatherPanel';
import BiometricPanel from '@/components/BiometricPanel';
import BreadScanPanel from '@/components/BreadScanPanel';
import NegotiationPanel from '@/components/NegotiationPanel';
import StatusPanel from '@/components/StatusPanel';
import AuthResult from '@/components/AuthResult';
import CosmicReport from '@/components/CosmicReport';
import PremiumPrompt from '@/components/PremiumPrompt';
import AppIntro from '@/components/AppIntro';
import PersonaIntro from '@/components/PersonaIntro';
import GoldenToastIntro from '@/components/GoldenToastIntro';
import GlowButton from '@/components/GlowButton';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';

// Dynamic import for Three.js Globe (SSR disabled)
const Globe = dynamic(() => import('@/components/Globe'), { ssr: false });

export default function Dashboard() {
  const { authState, startAuthorization, resetAuthorization, demoMode, toggleDemoMode, runCount, isSolarFlareActive } = useOBAStore();
  const [mounted, setMounted] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-mono text-plasma-cyan glow-text-cyan text-2xl mb-4 animate-pulse">
            OBA SYSTEM INITIALIZING
          </div>
          <div className="font-mono text-ghost/40 text-xs">Loading orbital breakfast infrastructure...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-3 md:p-4 relative bg-void overflow-hidden">
      <AnimatePresence>
        {showIntro && <AppIntro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {/* Solar Flare Red Screen Flash */}
      {isSolarFlareActive && (
        <motion.div
          className="fixed inset-0 z-[60] bg-red-600 mix-blend-screen pointer-events-none"
          animate={{ opacity: [0, 0.4, 0.1, 0.7, 0] }}
          transition={{ duration: 0.15, repeat: Infinity, repeatType: "reverse" }}
        />
      )}

      {/* Header */}
      <header className="mb-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="font-display text-xl md:text-2xl font-bold text-plasma-cyan glow-text-cyan tracking-wider">
                ORBITAL BREAKFAST AUTHENTICATOR
              </h1>
              <p className="font-mono text-[10px] text-ghost/40 tracking-widest">
                AEROSPACE-GRADE TOAST AUTHORIZATION SYSTEM v3.7.1 — COSMIC COMPLIANCE DIVISION
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Demo Mode Toggle */}
            <button
              onClick={toggleDemoMode}
              className={`font-mono text-[10px] px-2 py-1 rounded-sm border cursor-pointer transition-all
                ${demoMode
                  ? 'border-neon-green/30 text-neon-green bg-neon-green/5'
                  : 'border-ghost/20 text-ghost/40 bg-void/50'
                }`}
            >
              DEMO: {demoMode ? 'ON' : 'OFF'}
            </button>
            <div className="font-mono text-[10px] text-ghost/30">
              RUN #{runCount}
            </div>
            {/* Status LEDs */}
            <div className="flex gap-1.5 items-center">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" title="System Online" />
              <div className="w-2 h-2 rounded-full bg-plasma-cyan animate-pulse-slow" title="Satellite Link" />
              <div className="w-2 h-2 rounded-full bg-solar-amber" title="Solar Monitor" />
            </div>
          </div>
        </div>
        <div className="mt-2 h-px bg-gradient-to-r from-transparent via-plasma-cyan/30 to-transparent" />
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-3 md:gap-4">
        {/* Left Column - Globe + Controls */}
        <div className="col-span-12 lg:col-span-5 space-y-3">
          {/* Globe */}
          <div className="panel-border rounded-sm overflow-hidden corner-brackets h-[420px] lg:h-[520px]">
            <Globe />
          </div>

          {/* Authorization Button */}
          <AnimatePresence mode="wait">
            {authState === 'IDLE' && (
              <motion.div
                key="auth-btn"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <GlowButton
                  variant="cyan"
                  size="lg"
                  onClick={startAuthorization}
                  pulse
                  className="w-full"
                >
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl">🛰️</span>
                    <div className="text-left">
                      <div className="text-sm">INITIATE TOAST AUTHORIZATION</div>
                      <div className="text-[10px] opacity-60 font-normal normal-case">
                        Connect to orbital satellite network
                      </div>
                    </div>
                  </div>
                </GlowButton>
              </motion.div>
            )}

            {(authState === 'TRACKING' || authState === 'NEGOTIATION') && (
              <motion.div
                key="cancel-btn"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <GlowButton
                  variant="red"
                  size="md"
                  onClick={resetAuthorization}
                  className="w-full"
                >
                  ✕ ABORT AUTHORIZATION SEQUENCE
                </GlowButton>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Biometric + Bread (side by side on wider screens) */}
          <div className="grid grid-cols-2 gap-3">
            <BiometricPanel />
            <BreadScanPanel />
          </div>
        </div>

        {/* Center Column - Terminal + Negotiation */}
        <div className="col-span-12 lg:col-span-4 space-y-3">
          {/* Terminal */}
          <div className="min-h-[250px]">
            <Terminal />
          </div>

          {/* Negotiation Panel (appears during that state) */}
          <AnimatePresence>
            {authState === 'NEGOTIATION' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <NegotiationPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column - Status Panels */}
        <div className="col-span-12 lg:col-span-3 space-y-3">
          <StatusPanel />
          <SatelliteTracker />
          <SolarWeatherPanel />
        </div>
      </div>

      {/* Full-screen overlays */}
      <PersonaIntro />
      <GoldenToastIntro />
      <AuthResult />
      <PremiumPrompt />
      <CosmicReport />

      {/* Bottom Status Bar */}
      <footer className="mt-4 pt-3 border-t border-plasma-cyan/10">
        <div className="flex items-center justify-between font-mono text-[10px] text-ghost/30">
          <div className="flex items-center gap-4">
            <span>OBA v3.7.1</span>
            <span>|</span>
            <span>IOBA Certified</span>
            <span>|</span>
            <span>CCC: 847 Regulations</span>
          </div>
          <div className="flex items-center gap-4">
            <span>CLASSIFICATION: BREAKFAST CONFIDENTIAL</span>
            <span>|</span>
            <span>© 2024 Cosmic Compliance Division</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
