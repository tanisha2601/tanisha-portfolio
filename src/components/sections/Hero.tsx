"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Briefcase } from "lucide-react";
import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";
import { useEffect, useState } from "react";
import Image from "next/image";

const badges = [
  { text: "React.js", x: -20, y: -20, color: "text-[#61DAFB]" },
  { text: "Node.js", x: 100, y: -40, color: "text-[#339933]" },
  { text: "MERN", x: -40, y: 120, color: "text-neon-purple" },
  { text: "AI", x: 120, y: 140, color: "text-neon-cyan" },
  { text: "Open Source", x: 140, y: 40, color: "text-white" }
];

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Building scalable web applications, AI-powered solutions, and immersive digital experiences.";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.05)_0%,rgba(0,0,0,0)_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[128px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[128px] mix-blend-screen animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Text Content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 backdrop-blur-md"
            >
              <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
              <span className="text-sm font-medium text-neon-cyan">
                Open to Internship & Full-Time Opportunities
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="heading-lg mb-4"
            >
              <div className="text-gray-400 text-2xl md:text-3xl font-medium mb-2">Hi, I'm Tanisha</div>
              <div className="text-white">Full Stack Developer</div>
              <div className="text-gradient">Software Engineer</div>
              <div className="text-gradient-cyan">AI Enthusiast</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-24 max-w-xl text-gray-400 text-lg font-medium leading-relaxed"
            >
              <p>{text}<span className="animate-pulse text-neon-blue">_</span></p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-4"
            >
              <Link
                href="#projects"
                className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Magnetic>
                <Link
                  href="/tanisha_resume.pdf"
                  target="_blank"
                  className="px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold transition-all hover:scale-105 flex items-center justify-center gap-2 group"
                >
                Download Resume
                <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
              </Link>
            </Magnetic>
            </motion.div>
          </div>

          {/* Right Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-1 relative flex justify-center items-center mt-12 lg:mt-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <div className="absolute inset-0 rounded-full bg-linear-to-tr from-neon-blue via-neon-cyan to-neon-purple animate-spin-slow opacity-20 blur-xl" />
              
              <div className="absolute inset-2 rounded-full border border-white/10 bg-background/50 backdrop-blur-sm z-10 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-tr from-neon-blue/20 to-neon-purple/20 mix-blend-overlay" />
                
                <div className="w-full h-full relative z-20 rounded-4xl overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.2)] glass-card group">
                  {/* 
                    Note: Using a placeholder image styling. Ensure you place 'tanisha.jpeg' in the public/images folder 
                    with the background removed for the best effect.
                  */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    style={{ 
                      backgroundImage: "url('/images/tanisha.jpeg')", 
                      maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
                      WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)"
                    }} 
                  />
                  
                  {/* Fallback avatar icon if image is missing */}
                  <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-10">
                    <Briefcase size={120} />
                  </div>
                </div>
              </div>

              {/* Floating Badges */}
              {badges.map((badge, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 4 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                  className={`absolute glass px-4 py-2 rounded-full font-mono text-xs font-bold border border-white/10 shadow-lg cursor-pointer hover:border-neon-blue/50 transition-colors ${badge.color}`}
                  style={{
                    top: `calc(50% + ${badge.y}px)`,
                    left: `calc(50% + ${badge.x}px)`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {badge.text}
                </motion.div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-linear-to-b from-white/0 via-white/50 to-white/0 animate-pulse" />
      </motion.div>
    </section>
  );
}
