# Orbital Breakfast Authenticator (OBA)

The Orbital Breakfast Authenticator is a high-fidelity, satirical aerospace-grade web application designed for the modern dawn of cosmic breakfast security. Developed as a showpiece for high-impact hackathon presentations, OBA leverages a simulated network of 60 orbital satellites to authorize, validate, and theoretically toast substrate-based nutritional inputs (bread).

## Technical Overview

OBA is built on a modern, high-performance stack optimized for cinematic visual delivery and deterministic storytelling.

- **Frontend Framework**: Next.js 14 (App Router)
- **3D Engine**: Three.js via @react-three/fiber and @react-three/drei
- **Motion & UI**: Framer Motion and TailwindCSS
- **State Orchestration**: Zustand Centralized Store
- **Document Generation**: jsPDF for Cosmic Compliance Reporting

## Architectural Features

### 1. Unified State Machine
The core application logic is driven by a finite state machine (FSM) that manages the transition between IDLE, TRACKING, NEGOTIATION, and the various demo-specific failure or success outcomes. This ensures a predictable yet high-tension user experience.

### 2. Live Orbital Visualization
A real-time 3D terrestrial visualizer tracks 60 satellite instances across multiple orbital shells. The simulation includes atmospheric glow shaders, instanced mesh optimizations, and dynamic clustering for cinematic finales.

### 3. AI Satellite Personas
The "Negotiation" phase features three distinct AI personalities:
- **HELIOS-7 (Legendary)**: Militaristic and demanding.
- **AURORA-3 (Epic)**: Existentially inquisitive and philosophical.
- **AEGIS-12 (Rare)**: Bureaucratically obsessed with cosmic compliance.

### 4. Deterministic Demo Sequencing
The system is engineered for a 4-stage presentation narrative:
- **Run 1: The Crisis**: A localized Solar Flare event triggers a network-wide failure and satellite de-orbiting simulation.
- **Run 2: The Upsell**: Satellites are "busy," requiring a VIP manual hijack via a 3D first-person piloting minigame.
- **Run 3: The Divine Ending**: A hidden 100% Smile Coefficient trigger causes the satellite network to form a horizontal ring and fire a massive Super Beam.
- **Run 4: Normal Flow**: Standard successful authentication.

## Installation

Ensure you have Node.js 18+ installed on your local machine.

```bash
# Clone the repository
git clone https://github.com/HelloItsJustin/Orbital-Breakfast-Authenticator.git

# Enter the project directory
cd "Orbital Breakfast Authenticator"

# Install dependencies
npm install

# Run the development server
npm run dev
```

## Internal Terminal Interface

The integrated TTY interface (OBA_INTERNAL_TTY) supports real-time command processing for demo orchestration:

- `INITIATE`: Begin the authorization sequence.
- `RESET`: Perform a master reset of the demo run counter.
- `FORCE_FLARE`: Manually trigger the Solar Flare crisis on the next run.
- `FORCE_PREMIUM`: Skip directly to the VIP Minigame pilot sequence.
- `FORCE_DIVINE`: Enable the Super Beam finale for the immediate next run.
- `FORCE_NORMAL`: Reset to the standard successful flow.
- `HELP`: Display the full list of available diagnostic tools.

## Disclaimer

This project is a work of satire and hardware-free simulation. No actual satellites are harmed or controlled during the performance. This software does not possess the physical capability to toast bread.

---
Property of OBA Corp. Distributed under the Galactic General Public License.
