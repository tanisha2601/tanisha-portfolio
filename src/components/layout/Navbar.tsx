"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active section detection
      let current = "";
      for (const link of navLinks) {
        const section = document.querySelector(link.href);
        if (section) {
          const sectionTop = (section as HTMLElement).offsetTop;
          if (window.scrollY >= sectionTop - 200) {
            current = link.href;
          }
        }
      }
      setActiveSection(current);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center mt-6`}
    >
      <div 
        className={`flex items-center justify-between transition-all duration-500 rounded-full border ${
          scrolled 
            ? "bg-background/70 backdrop-blur-xl border-white/20 shadow-[0_4px_30px_rgba(0,240,255,0.1)] py-3 px-6 w-[90%] md:w-[70%]" 
            : "bg-transparent border-transparent py-4 px-8 w-full max-w-6xl"
        }`}
      >
        <Magnetic>
          <Link href="/" className="text-xl font-black tracking-tighter">
            <span className="text-white">Tanisha</span>
            <span className="text-neon-cyan">.</span>
          </Link>
        </Magnetic>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <Magnetic key={link.name}>
                <Link
                  href={link.href}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/20 -z-10"
                      transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                    />
                  )}
                </Link>
              </Magnetic>
            );
          })}
        </div>

        {/* Let's connect button */}
        <div className="hidden md:block">
          <Magnetic>
            <Link
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 transition-transform"
            >
              Let's Connect
            </Link>
          </Magnetic>
        </div>
      </div>
    </motion.nav>
  );
}
