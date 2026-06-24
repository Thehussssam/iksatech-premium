"use client";

import { HeroSection } from "@/components/sections/hero/HeroSection";
import { IntroScreen } from "@/components/sections/hero/IntroScreen";
import { useState, useEffect } from "react";

export default function Home() {
  const [showIntro, setShowIntro] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const hasSeenIntro = sessionStorage.getItem("iksatech-intro-seen");
    if (!hasSeenIntro) {
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem("iksatech-intro-seen", "true");
  };

  if (!isClient) return null;

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}
      
      {/* 
        HeroSection renders underneath the intro. 
        As the intro fades out and scales down, it seamlessly reveals the Hero. 
      */}
      <HeroSection />
    </main>
  );
}
