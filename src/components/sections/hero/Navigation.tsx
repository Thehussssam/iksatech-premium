"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Products", href: "#products" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navigation() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 left-0 right-0 z-50 flex justify-center pt-6 px-6 pointer-events-none"
    >
      <div className="flex items-center justify-between w-full max-w-6xl">
        {/* Logo */}
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="w-7 h-7 rounded-sm bg-gradient-to-br from-[var(--color-brand-cyan-light)] to-[var(--color-brand-cyan)] flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-[var(--background)] rounded-sm" />
          </div>
          <span className="font-semibold tracking-wide text-[var(--foreground)] text-sm">IKSATECH</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-1.5 py-1.5 pointer-events-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-5 py-1.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--foreground)]"
            >
              {hoveredLink === link.name && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{link.name}</span>
            </Link>
          ))}
        </div>
        
        {/* Mobile menu space / Utility */}
        <div className="w-8 h-8 pointer-events-auto md:opacity-0" />
      </div>
    </motion.nav>
  );
}
