// Solar weather mock data - simulates DONKI/SWPC-style data

export interface SolarEvent {
  type: 'FLARE' | 'CME' | 'STORM' | 'NORMAL';
  class: string;
  kpIndex: number;
  timestamp: string;
  message: string;
  severity: 'LOW' | 'MODERATE' | 'HIGH' | 'EXTREME';
}

export interface SolarConditions {
  kpIndex: number;
  solarWindSpeed: number;
  magneticFieldBz: number;
  protonFlux: number;
  xrayFlux: string;
  status: 'NOMINAL' | 'ELEVATED' | 'STORM' | 'SEVERE';
  events: SolarEvent[];
  toastSafe: boolean;
}

const FLARE_MESSAGES = [
  'X-class solar flare detected on sun\'s eastern limb. Breakfast operations may be affected.',
  'Coronal mass ejection en route to Earth. ETA: 2-3 days. Toast authorization temporarily suspended.',
  'Geomagnetic storm watch issued. Kp index exceeding breakfast safety thresholds.',
  'Solar proton event in progress. All non-essential toasting operations must cease immediately.',
  'Solar wind speed exceeding 700 km/s. Electromagnetic interference may affect toaster calibration.',
  'Type II radio burst detected. Communication with breakfast satellites may be degraded.',
];

const NOMINAL_MESSAGES = [
  'Solar conditions nominal. All breakfast frequencies clear.',
  'Quiet sun. Optimal conditions for toast authorization.',
  'Solar wind within normal parameters. Toaster-satellite link stable.',
  'No significant solar events. Breakfast clearance pathway is green.',
  'Geomagnetic field quiet. Toast-grade communications operational.',
];

// Generate solar conditions based on demo state
export function generateSolarConditions(forceStorm: boolean = false): SolarConditions {
  if (forceStorm) {
    return {
      kpIndex: 7 + Math.random() * 2,
      solarWindSpeed: 650 + Math.random() * 200,
      magneticFieldBz: -(15 + Math.random() * 10),
      protonFlux: 1000 + Math.random() * 9000,
      xrayFlux: 'X' + (2 + Math.random() * 8).toFixed(1),
      status: 'SEVERE',
      events: [
        {
          type: 'FLARE',
          class: 'X' + (2 + Math.random() * 8).toFixed(1),
          kpIndex: 8,
          timestamp: new Date().toISOString(),
          message: FLARE_MESSAGES[Math.floor(Math.random() * FLARE_MESSAGES.length)],
          severity: 'EXTREME',
        },
        {
          type: 'CME',
          class: 'Full Halo',
          kpIndex: 7,
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          message: 'Earth-directed CME detected. Breakfast satellite shielding protocols activated.',
          severity: 'HIGH',
        },
      ],
      toastSafe: false,
    };
  }

  const kp = 1 + Math.random() * 3;
  return {
    kpIndex: kp,
    solarWindSpeed: 300 + Math.random() * 150,
    magneticFieldBz: -(2 + Math.random() * 5),
    protonFlux: 0.1 + Math.random() * 10,
    xrayFlux: 'A' + (1 + Math.random() * 9).toFixed(1),
    status: 'NOMINAL',
    events: [
      {
        type: 'NORMAL',
        class: 'A' + (1 + Math.random() * 5).toFixed(1),
        kpIndex: kp,
        timestamp: new Date().toISOString(),
        message: NOMINAL_MESSAGES[Math.floor(Math.random() * NOMINAL_MESSAGES.length)],
        severity: 'LOW',
      },
    ],
    toastSafe: true,
  };
}

// Streaming telemetry values that update every tick
export function generateTelemetry() {
  return {
    signalStrength: 85 + Math.random() * 15,
    linkMargin: 3 + Math.random() * 8,
    bitErrorRate: Math.random() * 0.001,
    latency: 240 + Math.random() * 40,
    bandwidth: 150 + Math.random() * 100,
    packetLoss: Math.random() * 0.5,
    uptime: 99.95 + Math.random() * 0.05,
    temperature: -40 + Math.random() * 20,
    powerLevel: 90 + Math.random() * 10,
  };
}
