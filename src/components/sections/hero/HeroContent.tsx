"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroContent() {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tighter text-[var(--foreground)] mb-6 leading-[1.1]">
          Transforming Business Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-cyan-light)] to-[var(--color-brand-cyan)]">Digital Innovation</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl"
      >
        <p className="text-base md:text-lg text-[var(--color-muted)] font-light mb-10 leading-relaxed">
          IKSATECH designs, develops and automates digital solutions that help businesses scale faster and operate smarter.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
      >
        <button className="flex items-center justify-center gap-2 bg-[var(--foreground)] text-[var(--background)] px-7 py-3 rounded-full text-sm font-medium transition-transform hover:scale-105 active:scale-95">
          Start Your Project
          <ArrowRight size={16} />
        </button>
        <button className="glass-button text-[var(--foreground)] px-7 py-3 rounded-full text-sm font-medium">
          Explore Our Solutions
        </button>
      </motion.div>
    </div>
  );
}
