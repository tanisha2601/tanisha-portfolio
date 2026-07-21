"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { User, Code2, BrainCircuit, Rocket } from "lucide-react";

const stats = [
  { label: "Internships", value: "2+", icon: <User className="text-neon-cyan" size={24} /> },
  { label: "Projects Built", value: "8+", icon: <Rocket className="text-neon-purple" size={24} /> },
  { label: "MERN Stack", value: "Expert", icon: <Code2 className="text-neon-blue" size={24} /> },
  { label: "AI & ML", value: "Enthusiast", icon: <BrainCircuit className="text-white" size={24} /> },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-125 h-125 bg-neon-purple/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center lg:items-start mb-16 text-center lg:text-left"
        >
          <h2 className="heading-md mb-4 text-white">
            <span className="text-gradient">About</span> Me
          </h2>
          <div className="h-1 w-24 bg-linear-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left: Image & Stats */}
          <div className="w-full lg:w-5/12 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative w-full aspect-square max-w-sm mx-auto lg:max-w-none rounded-4xl overflow-hidden glass-card border border-white/20 group shadow-[0_0_40px_rgba(138,43,226,0.15)] hover:shadow-[0_0_60px_rgba(0,240,255,0.25)] transition-shadow duration-500"
            >
              <div className="absolute inset-0 bg-linear-to-tr from-neon-purple/20 to-neon-blue/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                style={{ backgroundImage: "url('/images/tanisha.jpeg')" }} 
              />
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-neon-cyan/30 transition-colors"
                >
                  <div className="mb-2 p-2 bg-white/5 rounded-full">{stat.icon}</div>
                  <div className="text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Personal Story */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12 flex flex-col gap-8"
          >
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/10 blur-[50px]" />
              
              <h3 className="text-2xl text-white font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-8 bg-neon-blue rounded-full" />
                My Journey
              </h3>
              
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  I'm <strong className="text-white font-semibold">Tanisha</strong>, a final year B.Tech Computer Science student at YMCA. What started as a curiosity about how websites function has evolved into a deep passion for software engineering, crafting robust systems, and exploring the frontiers of artificial intelligence.
                </p>
                <p>
                  My development philosophy is simple: <span className="text-neon-cyan italic">Build things that matter.</span> Over the last few years, I've transformed from building basic pages to architecting full-stack applications. Through my internships at Nayoda and InAmigos Foundation, I've honed my skills in the MERN stack, designing secure REST APIs, and optimizing database performance.
                </p>
                <p>
                  Beyond traditional web development, I am deeply fascinated by <strong className="text-neon-purple font-semibold">Agentic AI</strong> and machine learning. From building voice-activated assistants to integrating sophisticated computer vision models, I continuously push myself to bridge the gap between AI research and practical, user-centric software.
                </p>
              </div>
            </div>
            
            {/* Call to action connecting to skills */}
            <div className="flex items-center gap-4 text-gray-400">
              <div className="h-px bg-white/10 flex-1" />
              <p className="font-mono text-sm uppercase tracking-widest text-neon-blue">Curious about my tech stack?</p>
              <div className="h-px bg-white/10 flex-1" />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
