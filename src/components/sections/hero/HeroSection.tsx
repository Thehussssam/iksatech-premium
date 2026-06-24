"use client";

import dynamic from "next/dynamic";
import { HeroContent } from "./HeroContent";
import { Navigation } from "./Navigation";

// Lazy load the 3D canvas to ensure high Lighthouse scores on initial load
const Hero3D = dynamic(() => import("./Hero3D").then((mod) => mod.Hero3D), {
  ssr: false,
});

export function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[var(--background)]">
      {/* Noise Overlay for premium grain effect */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.03] mix-blend-overlay"
        style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}
      />
      
      {/* Deep Blue / Cyan Aurora Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--color-brand-cyan)] opacity-[0.08] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#0a2e5c] opacity-[0.15] blur-[150px] pointer-events-none" />
      
      <Navigation />
      
      {/* Dynamic 3D Background */}
      <Hero3D />
      
      {/* Foreground Content */}
      <HeroContent />
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--background)] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
