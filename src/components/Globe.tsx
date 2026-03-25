'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Stars, useTexture, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useOBAStore } from '@/store/useOBAStore';
import { useEffect } from 'react';

// Helper to convert lat/lng to 3D sphere coordinate
function latLngToVector3(lat: number, lng: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Earth globe with atmosphere and real textures
function Earth({ isSolarFlareActive }: { isSolarFlareActive: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const auraRef = useRef<THREE.Mesh>(null);
  
  // Load textures
  const [colorMap, bumpMap] = useTexture([
    '/textures/earth_texture.jpg',
    '/textures/earth_bump.png'
  ]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += delta * 0.03;
      
      if (isSolarFlareActive) {
        // Turn the atmosphere into a blazing solar fire
        (atmosphereRef.current.material as THREE.MeshBasicMaterial).color.lerp(new THREE.Color('#ff3300'), delta * 1.5);
        (atmosphereRef.current.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp((atmosphereRef.current.material as THREE.MeshBasicMaterial).opacity, 0.5, delta * 1.5);
      } else {
        (atmosphereRef.current.material as THREE.MeshBasicMaterial).color.lerp(new THREE.Color('#0066ff'), delta * 1.5);
      }
    }
    if (auraRef.current) {
      if (isSolarFlareActive) {
        (auraRef.current.material as THREE.MeshBasicMaterial).color.lerp(new THREE.Color('#ffaa00'), delta * 2);
        (auraRef.current.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp((auraRef.current.material as THREE.MeshBasicMaterial).opacity, 0.3, delta * 2);
      } else {
        (auraRef.current.material as THREE.MeshBasicMaterial).color.lerp(new THREE.Color('#00aaff'), delta * 2);
      }
    }
  });

  return (
    <group>
      {/* Earth sphere - Realistic */}
      <Sphere ref={meshRef} args={[2, 64, 64]}>
        <meshStandardMaterial
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={0.02}
          color="#cccccc" // slightly dim for deep space look
          roughness={0.8}
          metalness={0.1}
        />
      </Sphere>
      {/* Atmosphere glow */}
      <Sphere ref={atmosphereRef} args={[2.08, 32, 32]}>
        <meshBasicMaterial
          color="#0066ff"
          transparent={true}
          opacity={0.15}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>
      {/* Outer glow aura */}
      <Sphere ref={auraRef} args={[2.3, 32, 32]}>
        <meshBasicMaterial
          color="#00aaff"
          transparent={true}
          opacity={0.05}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>
    </group>
  );
}

function SatelliteModel({ active, color, isSolarFlareActive }: { active: boolean; color: string; isSolarFlareActive: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const activeScale = useRef(1);
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color: active ? '#ffffff' : color, transparent: true, opacity: active ? 1 : 0.6 }), [active, color]);
  const panelMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: active ? '#00f0ff' : '#225577', transparent: true, opacity: active ? 0.9 : 0.4 }), [active]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    
    // Solar flare overrides colors
    if (isSolarFlareActive) {
      (material as THREE.MeshBasicMaterial).color.lerp(new THREE.Color('#ff0000'), delta * 2);
      (panelMaterial as THREE.MeshBasicMaterial).color.lerp(new THREE.Color('#330000'), delta * 2);
      // Tumble out of control
      ref.current.rotation.x += delta * (Math.random() * 5);
      ref.current.rotation.y += delta * (Math.random() * 5);
      ref.current.rotation.z += delta * (Math.random() * 5);
    } else {
      // Normal animation scale/rotation if active
      if (active) {
        activeScale.current = THREE.MathUtils.lerp(activeScale.current, 1.8, delta * 3);
        ref.current.rotation.y += delta * 2;
        ref.current.rotation.x += delta;
      } else {
        activeScale.current = THREE.MathUtils.lerp(activeScale.current, 0.8, delta * 3);
        ref.current.rotation.y += delta * 0.2;
      }
      ref.current.scale.setScalar(activeScale.current);
    }
  });

  return (
    <group ref={ref}>
      {/* Body */}
      <mesh material={material}>
        <boxGeometry args={[0.04, 0.04, 0.08]} />
      </mesh>
      {/* Left Panel */}
      <mesh material={panelMaterial} position={[-0.06, 0, 0]}>
        <boxGeometry args={[0.08, 0.01, 0.04]} />
      </mesh>
      {/* Right Panel */}
      <mesh material={panelMaterial} position={[0.06, 0, 0]}>
        <boxGeometry args={[0.08, 0.01, 0.04]} />
      </mesh>
      {/* Highlight ring for active */}
      {active && !isSolarFlareActive && (
        <mesh>
          <ringGeometry args={[0.1, 0.12, 16]} />
          <meshBasicMaterial color="#00ff88" side={THREE.DoubleSide} transparent opacity={0.8} />
        </mesh>
      )}
    </group>
  );
}

// Satellite dots orbiting the earth
function SatelliteDots({ count = 60, active = false, isSolarFlareActive = false, isSuperBeam = false }: { count?: number; active?: boolean; isSolarFlareActive?: boolean; isSuperBeam?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate satellite positions on orbital shells
  const satellites = useMemo(() => {
    const sats = [];
    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      const speed = 0.1 + Math.random() * 0.3;
      const inclination = Math.random() * Math.PI;
      sats.push({ 
        baseRadius: radius,
        basePhi: phi,
        baseSpeed: speed,
        radius, theta, phi, speed, inclination, driftTime: Math.random() * 10 
      });
    }
    return sats;
  }, [count]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const children = groupRef.current.children;
    for (let i = 0; i < satellites.length && i < children.length; i++) {
      const sat = satellites[i];
      
      // Form a perfect horizontal ring at mid-latitude for better visibility
      if (isSuperBeam) {
        sat.radius = THREE.MathUtils.lerp(sat.radius, 3.8, delta * 3);
        sat.phi = THREE.MathUtils.lerp(sat.phi, 0.8, delta * 2); // Mid-latitude for visibility
        
        // Arrange in a perfect circle based on index
        const circleAngle = (i / satellites.length) * Math.PI * 2;
        sat.theta = THREE.MathUtils.lerp(sat.theta, circleAngle - (t * 2), delta * 2); 
        sat.speed = 0; 
      } else if (isSolarFlareActive) {
        sat.radius = THREE.MathUtils.lerp(sat.radius, 1.8, delta * 0.2); 
        sat.speed = THREE.MathUtils.lerp(sat.speed, 0, delta * 0.5);
      } else {
        sat.radius = THREE.MathUtils.lerp(sat.radius, sat.baseRadius, delta * 1.5); 
        sat.speed = THREE.MathUtils.lerp(sat.speed, sat.baseSpeed, delta * 1.5);
        sat.phi = THREE.MathUtils.lerp(sat.phi, sat.basePhi, delta * 1.5);
      }
      
      const angle = isSuperBeam ? sat.theta : (sat.theta + t * sat.speed);
      
      // Proper Spherical to Cartesian
      children[i].position.x = sat.radius * Math.sin(sat.phi) * Math.cos(angle);
      children[i].position.y = sat.radius * Math.cos(sat.phi);
      children[i].position.z = sat.radius * Math.sin(sat.phi) * Math.sin(angle);
      
      if (!isSolarFlareActive) {
        children[i].lookAt(0, isSuperBeam ? 3.5 : 0, 0); // Focus on the beam center if superbeam
      }
    }
  });

  return (
    <group ref={groupRef}>
      {satellites.map((_, i) => (
        <group key={i}>
          <SatelliteModel 
             active={i === 0 && active} 
             color={i < 3 ? '#ffaa00' : '#00f0ff'} 
             isSolarFlareActive={isSolarFlareActive}
          />
          {/* Synchronized laser lines into the divine center */}
          {isSuperBeam && (
            <Line
              points={[
                new THREE.Vector3(0, 3.8 * Math.cos(0.8), 0), // The center of the Satellite Ring at mid-latitude
                new THREE.Vector3(
                  groupRef.current?.children[i].position.x || 0,
                  groupRef.current?.children[i].position.y || 0,
                  groupRef.current?.children[i].position.z || 0
                )
              ]}
              color="#00ffcc"
              lineWidth={1.5}
              transparent
              opacity={0.3}
              blending={THREE.AdditiveBlending}
            />
          )}
        </group>
      ))}
    </group>
  );
}

// Orbit path rings
function OrbitPaths() {
  const paths = useMemo(() => {
    const orbits = [];
    const radii = [2.8, 3.2, 3.6, 4.0, 4.5];
    const inclinations = [0.1, 0.4, 0.8, 1.2, 0.6];
    for (let o = 0; o < radii.length; o++) {
      const points = [];
      for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        const r = radii[o];
        const inc = inclinations[o];
        points.push(new THREE.Vector3(
          r * Math.cos(angle),
          r * Math.sin(angle) * Math.sin(inc) * 0.3,
          r * Math.sin(angle) * Math.cos(inc)
        ));
      }
      orbits.push(points);
    }
    return orbits;
  }, []);

  return (
    <>
      {paths.map((points, i) => (
        <Line
          key={i}
          points={points}
          color="#00f0ff"
          lineWidth={0.5}
          transparent
          opacity={0.1}
        />
      ))}
    </>
  );
}

// Interactive Premium Minigame Element
function MinigameElements() {
  const { minigameCoords, targetCoords, authState } = useOBAStore();
  const groupRef = useRef<THREE.Group>(null);
  
  // Calculate win condition in loop to intercept immediately
  useFrame(() => {
    if (authState !== 'MINIGAME') return;
    const s = useOBAStore.getState();
    const distLat = Math.abs(s.minigameCoords.lat - s.targetCoords.lat);
    let distLng = Math.abs(s.minigameCoords.lng - s.targetCoords.lng);
    if (distLng > 180) distLng = 360 - distLng;
    const dist = Math.sqrt(distLat * distLat + distLng * distLng);
    if (dist < 4) {
      s.completeMinigame();
    }
  });

  if (authState !== 'MINIGAME') return null;

  const userPos = latLngToVector3(minigameCoords.lat, minigameCoords.lng, 2.3);
  const targetPos = latLngToVector3(targetCoords.lat, targetCoords.lng, 2.02); // Just above earth surface

  return (
    <group ref={groupRef}>
      {/* Target Zone */}
      <mesh position={targetPos} lookAt={() => new THREE.Vector3(0,0,0)}>
        <ringGeometry args={[0.1, 0.15, 32]} />
        <meshBasicMaterial color="#00ff88" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Target Zone Beacon/Line */}
      <Line 
        points={[targetPos, latLngToVector3(targetCoords.lat, targetCoords.lng, 3)]} 
        color="#00ff88" 
        lineWidth={2} 
        transparent 
        opacity={0.5} 
      />

      {/* User Controlled Satellite with 3rd-person Top-Down camera */}
      <group position={userPos} lookAt={() => new THREE.Vector3(0,0,0)}>
        {/* High altitude orbital camera looking straight down at the satellite and Earth */}
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={60} rotation={[0, 0, 0]} />
        <SatelliteModel active={true} color="#ffffff" isSolarFlareActive={false} />
      </group>
    </group>
  );
}

// Majestic Super Beam of Gratitude
function SuperBeamElements() {
  const { authState } = useOBAStore();
  
  if (authState !== 'GRATEFUL_SUPERBEAM') return null;
  
  const beamHeight = 3.8 * Math.cos(0.8); // Approx 2.65 (visible mid-latitude)
  
  return (
    <group position={[0, 0, 0]}>
       {/* Focus Point at Convergence Height */}
       <mesh position={[0, beamHeight, 0]}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
       </mesh>
       <mesh position={[0, beamHeight, 0]}>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
       </mesh>

       {/* Main Vertical Pillar - Extended */}
       <mesh position={[0, 6, 0]}>
         <cylinderGeometry args={[0.5, 0.5, 12, 32]} />
         <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
       </mesh>
       <mesh position={[0, 6, 0]}>
         <cylinderGeometry args={[1.8, 1.2, 12, 32]} />
         <meshBasicMaterial color="#00ffcc" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
       </mesh>
       
       {/* Ground Zero at North Pole Pole Surface */}
       <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshBasicMaterial color="#00ffcc" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
       </mesh>

       {/* Shockwave Rings at Convergence Height */}
       {[...Array(6)].map((_, i) => (
         <mesh key={i} position={[0, beamHeight + i * 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
           <ringGeometry args={[1.2 + i * 1.0, 1.4 + i * 1.0, 64]} />
           <meshBasicMaterial color="#00ffcc" transparent opacity={0.3 - i * 0.05} side={THREE.DoubleSide} />
         </mesh>
       ))}
    </group>
  );
}

export default function Globe() {
  const authState = useOBAStore((s) => s.authState);
  const isSolarFlareActive = useOBAStore((s) => s.isSolarFlareActive);
  const isTracking = authState === 'TRACKING' || authState === 'NEGOTIATION' || authState === 'PERSONA_INTRO';
  const isMinigame = authState === 'MINIGAME';
  const isSuperBeam = authState === 'GRATEFUL_SUPERBEAM';
  
  // Bind keyboard controls for Minigame
  useEffect(() => {
    if (authState !== 'MINIGAME') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      const speed = 2.5; // degrees of lat/lng movement per keypress
      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W': useOBAStore.getState().updateMinigameCoords(speed, 0); break;
        case 'ArrowDown': case 's': case 'S': useOBAStore.getState().updateMinigameCoords(-speed, 0); break;
        case 'ArrowLeft': case 'a': case 'A': useOBAStore.getState().updateMinigameCoords(0, -speed); break;
        case 'ArrowRight': case 'd': case 'D': useOBAStore.getState().updateMinigameCoords(0, speed); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [authState]);

  return (
    <div className="w-full h-full min-h-[300px] relative">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={isSolarFlareActive ? 0.3 : 1.5} />
        <directionalLight position={[10, 5, 10]} intensity={isSolarFlareActive ? 4.0 : 2.5} color={isSolarFlareActive ? '#ff3300' : '#ffffff'} />
        <pointLight position={[-10, -5, -10]} intensity={1.0} color={isSolarFlareActive ? '#ff0000' : '#0055ff'} />
        
        <Earth isSolarFlareActive={isSolarFlareActive} />
        
        {/* Hide regular satellites and orbits during minigame so the user can easily see their ship */}
        {!isMinigame && (
          <>
            <SatelliteDots count={60} active={isTracking || isSuperBeam} isSolarFlareActive={isSolarFlareActive} isSuperBeam={isSuperBeam} />
            <OrbitPaths />
          </>
        )}
        
        <MinigameElements />
        <SuperBeamElements />
        <Stars radius={50} depth={50} count={3000} factor={4} fade speed={isSolarFlareActive || isSuperBeam ? 0.2 : 1.5} />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!isMinigame} // Stop rotating when playing minigame so user can steer
          autoRotateSpeed={isSuperBeam ? 8.0 : 0.5} // Dramatic spin during super beam
          maxPolarAngle={Math.PI * 0.7}
          minPolarAngle={Math.PI * 0.3}
        />
      </Canvas>

      {/* HUD Overlay on Globe */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Corner indicators */}
        <div className="absolute top-2 left-2 font-mono text-[10px] text-plasma-cyan/50">
          <div>LAT: {(Math.random() * 90 - 45).toFixed(4)}°</div>
          <div>LNG: {(Math.random() * 360 - 180).toFixed(4)}°</div>
        </div>
        <div className="absolute top-2 right-2 font-mono text-[10px] text-plasma-cyan/50 text-right">
          <div>ALT: {(400 + Math.random() * 200).toFixed(1)} km</div>
          <div>VEL: {(7.2 + Math.random() * 0.8).toFixed(3)} km/s</div>
        </div>
        <div className="absolute bottom-2 left-2 font-mono text-[10px] text-plasma-cyan/50">
          <div>TRACKED: 24,847 OBJ</div>
        </div>
        {/* Crosshair */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border border-plasma-cyan/20 rounded-full" />
          <div className="absolute w-12 h-px bg-plasma-cyan/10" />
          <div className="absolute h-12 w-px bg-plasma-cyan/10" />
        </div>
      </div>
    </div>
  );
}
