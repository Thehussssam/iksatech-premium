"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, PresentationControls } from "@react-three/drei";
import { DigitalCore } from "./DigitalCore";
import { Suspense } from "react";

export function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 opacity-80 mix-blend-screen pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#5ba3c5" />
        
        <Suspense fallback={null}>
          <PresentationControls
            global
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 4, Math.PI / 4]}
            azimuth={[-Math.PI / 4, Math.PI / 4]}
          >
            <DigitalCore />
          </PresentationControls>
          
          {/* Preset environment for realistic glass reflections */}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
