"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const text = "IKSATECH";

  useEffect(() => {
    // Total intro timing: staggered letters (approx 1s) + 800ms wait = ~1.8s
    // Fade out takes 0.8s
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for exit animation to complete before triggering unmount callback
      setTimeout(onComplete, 800);
    }, 1800); 

    return () => clearTimeout(timer);
  }, [onComplete]);

  // Framer motion variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 15, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro"
          variants={container}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]"
        >
          <div className="flex overflow-hidden">
            {text.split("").map((char, index) => (
              <motion.span
                key={index}
                variants={letter}
                className="text-white text-2xl sm:text-3xl md:text-4xl font-medium tracking-[0.2em]"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
