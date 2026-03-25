'use client';

import { create } from 'zustand';
import { SATELLITE_PERSONAS, SatellitePersona, generateSatelliteCatalog, calculateZenithWindow } from '@/data/satellites';
import { generateSolarConditions, SolarConditions, generateTelemetry } from '@/data/solarWeather';
import { getRandomError, PROCESSING_MESSAGES } from '@/data/errorMessages';

// FSM States
export type AuthState = 'IDLE' | 'TRACKING' | 'PERSONA_INTRO' | 'NEGOTIATION' | 'FAILURE' | 'SUCCESS' | 'REPORT' | 'PREMIUM_PROMPT' | 'MINIGAME' | 'GRATEFUL_SUPERBEAM' | 'GOLDEN_TOAST';

export interface TerminalLine {
  text: string;
  type: 'system' | 'info' | 'warning' | 'error' | 'success' | 'input';
  timestamp: string;
}

export interface OBAStore {
  // FSM
  authState: AuthState;
  setAuthState: (state: AuthState) => void;
  
  // Demo mode
  runCount: number;
  demoMode: boolean;
  shouldFail: () => boolean;
  incrementRun: () => void;
  toggleDemoMode: () => void;
  
  // Satellite
  activeSatellite: SatellitePersona | null;
  satelliteCatalog: ReturnType<typeof generateSatelliteCatalog>;
  trackedCount: number;
  zenithWindow: ReturnType<typeof calculateZenithWindow> | null;
  selectRandomSatellite: () => void;
  
  // Solar
  solarConditions: SolarConditions | null;
  telemetry: ReturnType<typeof generateTelemetry>;
  updateSolarConditions: (forceStorm?: boolean) => void;
  updateTelemetry: () => void;
  
  // Biometrics
  smileCoefficient: number;
  setSmileCoefficient: (v: number) => void;
  biometricValidated: boolean;
  setBiometricValidated: (v: boolean) => void;
  
  // Bread scan
  breadScanned: boolean;
  breadType: string;
  setBreadScanned: (v: boolean) => void;
  setBreadType: (v: string) => void;
  
  // Negotiation
  dialogueIndex: number;
  setDialogueIndex: (i: number) => void;
  advanceDialogue: () => void;
  
  // Terminal
  terminalLines: TerminalLine[];
  addTerminalLine: (text: string, type: TerminalLine['type']) => void;
  clearTerminal: () => void;
  
  // Auth result
  errorMessage: ReturnType<typeof getRandomError> | null;
  authCode: string | null;
  
  // Processing
  processingMessages: string[];
  currentProcessingIndex: number;
  advanceProcessing: () => void;
  
  // Solar Flare Event
  isSolarFlareActive: boolean;
  triggerSolarFlare: () => void;
  
  // Premium Minigame
  minigameCoords: { lat: number; lng: number };
  targetCoords: { lat: number; lng: number };
  updateMinigameCoords: (latDelta: number, lngDelta: number) => void;
  completeMinigame: () => void;
  
  // Master reset
  resetAuthorization: () => void;
  
  // Run full auth flow
  startAuthorization: () => void;
}

function getTimestamp(): string {
  return new Date().toISOString().substring(11, 23);
}

const initialCatalog = generateSatelliteCatalog(200);

export const useOBAStore = create<OBAStore>((set, get) => ({
  // FSM
  authState: 'IDLE',
  setAuthState: (state) => set({ authState: state }),
  
  // Demo mode - first run fails, second succeeds
  runCount: 0,
  demoMode: true,
  shouldFail: () => {
    const { runCount, demoMode } = get();
    if (!demoMode) return Math.random() > 0.5;
    return runCount === 1; // First run always fails (incremented at start)
  },
  incrementRun: () => set((s) => ({ runCount: s.runCount + 1 })),
  toggleDemoMode: () => set((s) => ({ demoMode: !s.demoMode })),
  
  // Satellite
  activeSatellite: null,
  satelliteCatalog: initialCatalog,
  trackedCount: initialCatalog.length,
  zenithWindow: null,
  selectRandomSatellite: () => {
    const persona = SATELLITE_PERSONAS[Math.floor(Math.random() * SATELLITE_PERSONAS.length)];
    const zenith = calculateZenithWindow();
    set({ activeSatellite: persona, zenithWindow: { ...zenith, eligible: true } });
  },
  
  // Solar
  solarConditions: null,
  telemetry: generateTelemetry(),
  updateSolarConditions: (forceStorm = false) => {
    set({ solarConditions: generateSolarConditions(forceStorm) });
  },
  updateTelemetry: () => set({ telemetry: generateTelemetry() }),
  
  // Biometrics
  smileCoefficient: 0,
  setSmileCoefficient: (v) => set({ smileCoefficient: v }),
  biometricValidated: false,
  setBiometricValidated: (v) => set({ biometricValidated: v }),
  
  // Bread scan
  breadScanned: false,
  breadType: 'Commercial White',
  setBreadScanned: (v) => set({ breadScanned: v }),
  setBreadType: (v) => set({ breadType: v }),
  
  // Negotiation
  dialogueIndex: 0,
  setDialogueIndex: (i) => set({ dialogueIndex: i }),
  advanceDialogue: () => set((s) => ({ dialogueIndex: s.dialogueIndex + 1 })),
  
  // Terminal
  terminalLines: [],
  addTerminalLine: (text, type) => set((s) => ({
    terminalLines: [...s.terminalLines, { text, type, timestamp: getTimestamp() }].slice(-100),
  })),
  clearTerminal: () => set({ terminalLines: [] }),
  
  // Auth result
  errorMessage: null,
  authCode: null,
  
  // Processing
  processingMessages: PROCESSING_MESSAGES,
  currentProcessingIndex: 0,
  advanceProcessing: () => set((s) => ({
    currentProcessingIndex: (s.currentProcessingIndex + 1) % PROCESSING_MESSAGES.length,
  })),
  
  // Solar Flare Event
  isSolarFlareActive: false,
  triggerSolarFlare: () => {
    const store = get();
    set({ 
      isSolarFlareActive: true, 
      errorMessage: { 
        title: 'ERR_SOLAR_FLARE_CME_IMPACT', 
        message: 'ALL SATELLITES DOWN. AWAIT SYSTEM RESTORATION.', 
        code: 'ERR_0XF_CME' 
      } 
    });
    store.addTerminalLine('CRITICAL: MASSIVE X-CLASS SOLAR FLARE DETECTED', 'error');
    store.addTerminalLine('WARNING: IONOSPHERIC SCINTILLATION EXCEEDING LIMITS', 'warning');
    store.addTerminalLine('SATELLITE COMMUNICATIONS SEVERED. CONNECTION LOST.', 'error');
    
    // Switch to failure after the animation plays
    setTimeout(() => {
      set({ authState: 'FAILURE' });
    }, 4500);
  },
  
  // Premium Minigame
  minigameCoords: { lat: 0, lng: 0 },
  targetCoords: { lat: 34.05, lng: -118.24 }, // LA area
  updateMinigameCoords: (latDelta, lngDelta) => set((s) => ({
    minigameCoords: { 
      lat: Math.max(-90, Math.min(90, s.minigameCoords.lat + latDelta)), 
      lng: (s.minigameCoords.lng + lngDelta + 540) % 360 - 180 
    }
  })),
  completeMinigame: () => {
    const s = get();
    set({ authState: 'SUCCESS' });
    s.addTerminalLine('TARGET ACQUIRED. SATELLITE PILOTING SUCCESSFUL.', 'success');
  },
  
  // Master reset
  resetAuthorization: () => set({
    authState: 'IDLE',
    activeSatellite: null,
    zenithWindow: null,
    solarConditions: null,
    smileCoefficient: 0,
    biometricValidated: false,
    breadScanned: false,
    dialogueIndex: 0,
    errorMessage: null,
    authCode: null,
    currentProcessingIndex: 0,
    terminalLines: [],
    isSolarFlareActive: false,
    minigameCoords: { lat: 0, lng: 0 },
  }),
  
  // Start authorization flow
  startAuthorization: () => {
    const store = get();
    store.resetAuthorization();
    store.incrementRun();
    store.addTerminalLine('OBA SYSTEM v3.7.1 — Orbital Breakfast Authenticator', 'system');
    store.addTerminalLine(`[DIAGNOSTIC]: SYSTEM RUN #${store.runCount}`, 'info');
    store.addTerminalLine('Initializing cosmic toast authorization sequence...', 'info');
    set({ authState: 'TRACKING' });
    
    // Simulate tracking phase
    setTimeout(() => {
      const s = get();
      s.addTerminalLine('Scanning orbital catalog... 24,847 objects tracked', 'info');
      
      // Demomode Run 2 triggers the premium busy state
      if (s.runCount === 2 && s.demoMode) {
        setTimeout(() => {
          s.addTerminalLine('ERR_ORBITAL_CONGESTION: ALL SATELLITES ENGAGED IN CRYPTO MINING.', 'error');
          s.addTerminalLine('FREE TIER LIMIT REACHED ALREADY TODAY.', 'warning');
          s.addTerminalLine('CONNECTION FAILED.', 'error');
          set({ authState: 'PREMIUM_PROMPT' });
        }, 1500);
        return;
      }
      
      s.selectRandomSatellite();
      s.updateSolarConditions(s.shouldFail());
      
      setTimeout(() => {
        const s2 = get();
        if (s2.activeSatellite) {
          s2.addTerminalLine(`Satellite acquired: ${s2.activeSatellite.name} [${s2.activeSatellite.designation}]`, 'success');
          s2.addTerminalLine(`Orbit: ${s2.activeSatellite.orbitType} @ ${s2.activeSatellite.altitude} km`, 'info');
          s2.addTerminalLine('Establishing encrypted breakfast channel...', 'info');
        }
        
        setTimeout(() => {
          const s3 = get();
          s3.addTerminalLine('Channel established. Identifying persona signature...', 'success');
          set({ authState: 'PERSONA_INTRO' });
          
          setTimeout(() => {
            get().addTerminalLine('Persona confirmed. Initiating AI negotiation protocol.', 'info');
            set({ authState: 'NEGOTIATION' });
          }, 4500); // Wait for the 4s intro animation
        }, 2000);
      }, 2000);
    }, 1500);
  },
}));
