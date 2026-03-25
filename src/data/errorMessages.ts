// FOAAS-style locally-generated error messages for toast authorization failures

export const ERROR_MESSAGES = [
  {
    title: 'COSMIC TOAST VIOLATION',
    message: 'Your bread has been flagged by the International Breakfast Space Station. The audacity of your crumb structure has offended three separate satellite constellations.',
    code: 'ERR_BREAD_HUBRIS_001',
  },
  {
    title: 'ORBITAL DENIAL PROTOCOL',
    message: 'The satellite has reviewed your toast request and would like you to know that it has seen better bread on asteroids. Authorization denied with extreme prejudice.',
    code: 'ERR_UNWORTHY_CARBS_042',
  },
  {
    title: 'SOLAR INTERFERENCE DETECTED',
    message: 'A solar flare has disrupted the toaster-satellite quantum link. Your bread is now classified as a potential electromagnetic hazard. Please step away from the kitchen.',
    code: 'ERR_SOLAR_BREAD_FAULT_007',
  },
  {
    title: 'BIOMETRIC BREAKFAST FAILURE',
    message: 'Your smile was insufficient to unlock toast privileges. The satellite requires a minimum Smile Coefficient of 0.847. You registered a 0.2. Try being happier about bread.',
    code: 'ERR_INSUFFICIENT_JOY_013',
  },
  {
    title: 'ZENITH WINDOW CLOSED',
    message: 'The authorization satellite has passed beyond your zenith window. It will return in approximately 94 minutes. Maybe have cereal instead. Just kidding. Cereal also requires authorization.',
    code: 'ERR_MISSED_WINDOW_088',
  },
  {
    title: 'BREAD CLEARANCE REVOKED',
    message: 'Your security clearance for bread-related thermal operations has been suspended pending review by the Committee on Orbital Breakfast Affairs (COBA). This is not a drill.',
    code: 'ERR_CLEARANCE_VOID_055',
  },
  {
    title: 'QUANTUM TOAST PARADOX',
    message: 'Your bread exists in a superposition of toasted and untoasted states. Observing it collapsed the wave function unfavorably. Schrödinger sends his regards.',
    code: 'ERR_QUANTUM_BREAD_STATE_099',
  },
  {
    title: 'REGULATORY NON-COMPLIANCE',
    message: 'You failed to submit Form TB-7734-A in triplicate. Also, your bread-to-butter ratio violates Section 47.3(b) of the Cosmic Bread Code. Also, the form doesn\'t exist.',
    code: 'ERR_FORM_MISSING_202',
  },
  {
    title: 'ATMOSPHERIC REENTRY FAILURE',
    message: 'Your toast authorization signal burned up during atmospheric reentry. The toast authorization, like your breakfast plans, has been reduced to ash.',
    code: 'ERR_SIGNAL_BURNUP_404',
  },
  {
    title: 'DIPLOMATIC BREAKFAST INCIDENT',
    message: 'Your toast request has triggered a diplomatic incident between three orbital breakfast authorities. Until ceasefire negotiations conclude, all bread operations are frozen.',
    code: 'ERR_BREAKFAST_DIPLOMACY_500',
  },
  {
    title: 'COSMIC RAY INTERFERENCE',
    message: 'A stray cosmic ray has flipped a critical bit in the toast authorization matrix. Your "approved" status has been randomly changed to "absolutely not." Space is harsh.',
    code: 'ERR_BIT_FLIP_TOAST_777',
  },
  {
    title: 'THERMAL AUTHORIZATION TIMEOUT',
    message: 'Your toast request timed out after 0.003 seconds. In space, every millisecond counts. Your bread, unfortunately, does not count at all.',
    code: 'ERR_TOAST_TIMEOUT_408',
  },
];

export function getRandomError() {
  return ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)];
}

// Sarcastic status messages shown during processing
export const PROCESSING_MESSAGES = [
  'Triangulating bread position via GPS...',
  'Cross-referencing gluten database...',
  'Calibrating Maillard reaction parameters...',
  'Consulting with 3 orbital breakfast authorities...',
  'Encrypting toast request with 256-bit crumb cipher...',
  'Running thermodynamic simulation on bread substrate...',
  'Checking bread against international sanctions list...',
  'Validating carbohydrate security clearance...',
  'Synchronizing toaster clock with atomic time...',
  'Performing spectral analysis of bread composition...',
  'Querying cosmic background radiation levels...',
  'Establishing quantum-encrypted breakfast channel...',
  'Loading toast compliance regulations (847 sections)...',
  'Verifying butter allocation protocols...',
  'Scanning for rogue crumb particles...',
  'Initializing orbital toast trajectory calculator...',
  'Authenticating bread fingerprint...',
  'Cross-referencing with toast incidents database...',
  'Checking satellite zenith alignment...',
  'Calculating optimal browning coefficient...',
  'Verifying solar panel charge for toast transmission...',
  'Running breakfast threat assessment algorithm...',
  'Contacting Department of Breakfast Affairs...',
  'Decrypting satellite breakfast authorization keys...',
  'Performing final toast readiness evaluation...',
];
