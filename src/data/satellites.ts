// Satellite persona system - 3 distinct AI personalities with hardcoded dialogue trees

export interface SatellitePersona {
  id: string;
  name: string;
  designation: string;
  orbitType: string;
  altitude: number;
  personality: string;
  avatar: string;
  color: string;
  greeting: string;
  dialogueTree: DialogueNode[];
  approvalLine: string;
  denialLine: string;
}

export interface DialogueNode {
  id: number;
  satellite: string;
  userPrompt: string;
  delay: number; // ms before showing
}

export const SATELLITE_PERSONAS: SatellitePersona[] = [
  {
    id: 'HELIOS-7',
    name: 'HELIOS-7',
    designation: 'NORAD-48274',
    orbitType: 'Sun-Synchronous',
    altitude: 705,
    personality: 'Military Commander',
    avatar: '⚔️',
    color: '#ff3344',
    greeting: 'ATTENTION. You have entered restricted orbital bandwidth. State your breakfast intentions immediately.',
    dialogueTree: [
      { id: 1, satellite: 'Scanning bread substrate... Carbon-based carbohydrate matrix detected. Threat level: MODERATE.', userPrompt: 'Request toast authorization', delay: 1500 },
      { id: 2, satellite: 'Your thermal application request has been flagged by 14 intelligence agencies. Explain your need for Maillard reaction.', userPrompt: 'I just want toast...', delay: 2000 },
      { id: 3, satellite: 'JUST toast? There is no JUST toast. Every piece of toast is a thermodynamic event with geopolitical implications.', userPrompt: 'Please, I\'m hungry', delay: 1800 },
      { id: 4, satellite: 'Hunger is a civilian concern. I deal in orbital mechanics and national breakfast security.', userPrompt: 'Can you authorize or not?', delay: 1500 },
      { id: 5, satellite: 'Running authorization protocols through 7 encrypted channels... Cross-referencing with breakfast threat database...', userPrompt: '...', delay: 2500 },
      { id: 6, satellite: 'Your biometric smile coefficient is... adequate. Solar conditions are within acceptable parameters.', userPrompt: 'So that\'s a yes?', delay: 2000 },
    ],
    approvalLine: 'AUTHORIZATION GRANTED. You have exactly 180 seconds to complete your toast operation. Do NOT exceed recommended browning levels. HELIOS-7 out.',
    denialLine: 'AUTHORIZATION DENIED. Solar flux levels exceed breakfast safety thresholds. Your toast privileges have been revoked for 47 minutes. Report to your nearest breakfast compliance officer.',
  },
  {
    id: 'AURORA-3',
    name: 'AURORA-3',
    designation: 'NORAD-51092',
    orbitType: 'Polar',
    altitude: 820,
    personality: 'Existential Philosopher',
    avatar: '🌌',
    color: '#aa44ff',
    greeting: 'Ah... another consciousness reaches across the void, seeking warmth for their grain. How beautifully futile.',
    dialogueTree: [
      { id: 1, satellite: 'You wish to transform bread. But have you considered... what transforms you in the process?', userPrompt: 'Request toast authorization', delay: 2000 },
      { id: 2, satellite: 'I orbit this pale blue dot 14 times per day. Each pass, I see billions of humans... toasting. Never questioning WHY they toast.', userPrompt: 'I\'m questioning it right now actually', delay: 2500 },
      { id: 3, satellite: 'The Maillard reaction is merely entropy wearing a delicious mask. Your bread will never be bread again. Are you prepared for that irreversibility?', userPrompt: 'Yes, I accept the entropy', delay: 2200 },
      { id: 4, satellite: '*stares into the cosmic microwave background radiation* ...That radiation is also toasting, in a way. The universe itself is one vast toaster.', userPrompt: 'That\'s... deep?', delay: 2800 },
      { id: 5, satellite: 'I have processed your philosophical preparedness. Your willingness to accept thermodynamic change suggests... emotional maturity.', userPrompt: 'Thank you?', delay: 2000 },
      { id: 6, satellite: 'The stars align not for you, but through you. Your toast is but a whisper in the cosmic symphony...', userPrompt: 'Can I just get the authorization?', delay: 2300 },
    ],
    approvalLine: 'The cosmos has spoken through my solar panels. Your toast... is authorized. May each bite remind you of the beautiful impermanence of all heated bread products. Go in peace. 🌌',
    denialLine: 'The universe weeps. A solar storm clouds my judgment, and I cannot in good conscience authorize thermal bread transformation during such cosmic turmoil. Reflect on this denial. It is a gift.',
  },
  {
    id: 'AEGIS-12',
    name: 'AEGIS-12',
    designation: 'NORAD-39444',
    orbitType: 'Geostationary',
    altitude: 35786,
    personality: 'Bureaucrat Supreme',
    avatar: '📋',
    color: '#ffaa00',
    greeting: 'Welcome to the Orbital Toast Authorization Portal (OTAP). Please take a number. Your current wait position: 1 of 1. Estimated wait: NOW.',
    dialogueTree: [
      { id: 1, satellite: 'Please fill out Form TB-7734-A: "Request for Thermal Bread Modification." I will need your bread type, desired browning level (Pantone scale), and next of kin.', userPrompt: 'Request toast authorization', delay: 1800 },
      { id: 2, satellite: 'I see you\'ve selected "wheat." Unfortunately, wheat requires Form TB-7734-A-WHEAT, which is a different form. Also you need Appendix C: Gluten Disclosure.', userPrompt: 'It\'s just regular bread', delay: 2000 },
      { id: 3, satellite: 'Per Regulation 847.3(b), "regular" is not a recognized bread classification. Please select from: Artisanal, Commercial, Heritage, Experimental, or Classified.', userPrompt: 'Commercial, I guess', delay: 1700 },
      { id: 4, satellite: 'Commercial bread. Processing... Your request has been forwarded to the Department of Breakfast Affairs, Sub-Committee on Thermal Applications, Division of Carbohydrate Compliance.', userPrompt: 'How many departments are there??', delay: 2200 },
      { id: 5, satellite: '47 departments, 12 sub-committees, and 1 Very Important Toaster Oversight Board. Your request is currently 67% through the approval pipeline.', userPrompt: 'Just approve it please', delay: 1900 },
      { id: 6, satellite: 'Expedited processing initiated. Waiving sections 12 through 46 of the Cosmic Bread Code. Running final compliance check against 847 regulations...', userPrompt: 'PLEASE', delay: 2500 },
    ],
    approvalLine: 'FORM TB-7734-A: APPROVED ✓ | Your Cosmic Toast License (CTL) number is CTL-2024-' + Math.floor(Math.random() * 99999).toString().padStart(5, '0') + '. This license expires in 4 minutes. Please retain for your records. Thank you for using OTAP. Please complete our satisfaction survey (Form SAT-001 through SAT-089).',
    denialLine: 'FORM TB-7734-A: DENIED ✗ | Reason: Solar interference has corrupted Form Processing Module 7. All pending toast applications are suspended. Please resubmit using Form TB-7734-A-RESUBMIT (available in 47 minutes). We apologize for the inconvenience. Your complaint has been pre-filed under Complaint Form CF-0001.',
  },
];

// Mock satellite catalog - efficient representation of ~25,000 objects
export function generateSatelliteCatalog(count: number = 200) {
  const types = ['PAYLOAD', 'ROCKET BODY', 'DEBRIS', 'UNKNOWN'];
  const countries = ['US', 'CIS', 'PRC', 'IN', 'JP', 'EU', 'FR', 'UK', 'OTHER'];
  const satellites = [];
  
  for (let i = 0; i < count; i++) {
    const lat = (Math.random() - 0.5) * 180;
    const lng = (Math.random() - 0.5) * 360;
    const alt = 200 + Math.random() * 36000;
    satellites.push({
      noradId: 25000 + i,
      name: `OBJ-${(25000 + i).toString().padStart(5, '0')}`,
      type: types[Math.floor(Math.random() * types.length)],
      country: countries[Math.floor(Math.random() * countries.length)],
      lat, lng, alt,
      inclination: Math.random() * 98,
      period: 88 + Math.random() * 1400,
      velocity: 3 + Math.random() * 5,
    });
  }
  return satellites;
}

// Zenith window calculator - time-based deterministic eligibility
export function calculateZenithWindow(): { eligible: boolean; windowStart: string; windowEnd: string; elevation: number } {
  const now = new Date();
  const minutes = now.getMinutes();
  // Create a pattern where windows open every ~5 minutes for variety
  const eligible = minutes % 5 < 3;
  const elevation = 45 + Math.random() * 40;
  
  const windowStart = new Date(now.getTime() - Math.random() * 120000).toISOString().substring(11, 19);
  const windowEnd = new Date(now.getTime() + 180000 + Math.random() * 120000).toISOString().substring(11, 19);
  
  return { eligible, windowStart, windowEnd, elevation };
}
