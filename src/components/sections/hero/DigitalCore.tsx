"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Float, Line } from "@react-three/drei";
import * as THREE from "three";

export function DigitalCore() {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);

  // Generate data splines (curved lines representing data flow and ERP connectivity)
  const splineCount = 3;
  const splines = useMemo(() => {
    const lines = [];
    for (let i = 0; i < splineCount; i++) {
      const points = [];
      // Create a smooth curve wrapping around the core
      for (let j = 0; j <= 50; j++) {
        const t = j / 50;
        const angle = t * Math.PI * 4 + (i * Math.PI * 2) / splineCount;
        const radius = 1.3 + Math.sin(t * Math.PI) * 0.7;
        points.push(
          new THREE.Vector3(
            Math.cos(angle) * radius,
            (t - 0.5) * 4,
            Math.sin(angle) * radius
          )
        );
      }
      lines.push(points);
    }
    return lines;
  }, [splineCount]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.1;
      knotRef.current.rotation.y += delta * 0.15;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.05;
      shellRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        
        {/* Outer Premium Glass Prism (Representing Structure / ERP integration) */}
        <mesh ref={shellRef}>
          <octahedronGeometry args={[1.8, 0]} />
          <MeshTransmissionMaterial 
            backside
            samples={4}
            thickness={0.8}
            chromaticAberration={0.04} // Reduced for a more elegant, less "cyberpunk" feel
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.1}
            temporalDistortion={0.0}
            color="#e0f2fe"
            transmission={1}
            roughness={0.05}
            ior={1.4}
          />
          {/* Subtle edge highlight for the glass for an engineered look */}
          <lineSegments>
            <edgesGeometry args={[new THREE.OctahedronGeometry(1.8, 0)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.1} />
          </lineSegments>
        </mesh>

        {/* Inner Torus Knot (Representing AI / Complex Logic) */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.7, 0.2, 128, 32]} />
          <meshStandardMaterial 
            color="#5ba3c5" 
            emissive="#0a2e5c"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Data Flow Splines (Representing seamless connectivity) */}
      {splines.map((points, index) => (
        <Line
          key={index}
          points={points}
          color="#8bcbf0"
          lineWidth={1.5}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  );
}
