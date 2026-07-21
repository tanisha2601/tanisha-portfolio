"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    title: "SkillSphere",
    description: "AI-Powered Hyperlocal Freelance Marketplace. Features a real-time chat, secure payments, role-based dashboards, and a robust service marketplace.",
    tech: ["React.js", "Node.js", "MongoDB", "Redux", "Socket.IO", "Razorpay"],
    metrics: ["1k+ Users", "150ms Latency"],
    github: "https://github.com/tanisha2601",
    demo: "#",
    image: "/projects/skillsphere.png",
    featured: true,
  },
  {
    title: "Jarvis AI Assistant",
    description: "Voice-activated AI assistant capable of web automation, launching applications, fetching weather updates, and managing reminders.",
    tech: ["Python", "OpenAI API", "Speech Recognition", "Selenium"],
    metrics: ["99% Accuracy", "Real-time"],
    github: "https://github.com/tanisha2601",
    demo: "#",
    image: "/projects/jarvis.png",
    featured: true,
  },
  {
    title: "Smart Vision Assistant",
    description: "Accessibility-focused AI system offering real-time object detection and voice feedback for visually impaired individuals.",
    tech: ["Python", "OpenCV", "YOLO", "TensorFlow"],
    metrics: ["60 FPS", "Multi-object"],
    github: "https://github.com/tanisha2601",
    demo: "#",
    image: "/projects/smart_vision.png",
    featured: true,
  }
];

const minorProjects = [
  { title: "DocFlow", description: "Google Docs clone with real-time collaboration via WebSockets.", image: "/projects/docflow.png" },
  { title: "Task Tracker", description: "Efficient task management application with Kanban interface.", image: "/projects/task_tracker.png" },
  { title: "Student Enrollment", description: "Comprehensive student management and dashboard system.", image: "/projects/student_enrollment.png" },
  { title: "GrowEasy AI", description: "AI-powered CSV importer, data visualization and processor.", image: "/projects/groweasy.png" }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-150 h-150 bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none -z-10" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-24 text-center"
        >
          <h2 className="heading-md mb-4 text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="h-1 w-24 bg-linear-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-32 mb-40">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 group`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-3/5 relative rounded-4xl overflow-hidden glass-card border border-white/10 group-hover:border-neon-cyan/30 transition-all duration-500 shadow-2xl">
                <div className="absolute inset-0 bg-linear-to-tr from-neon-blue/10 to-neon-purple/10 opacity-50 group-hover:opacity-0 transition-opacity duration-500 z-10 mix-blend-overlay" />
                <div className="aspect-16/10 w-full relative overflow-hidden">
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className={`w-full lg:w-2/5 flex flex-col ${index % 2 !== 0 ? 'lg:items-start text-left' : 'lg:items-end lg:text-right'}`}>
                <p className="text-neon-cyan font-mono text-sm mb-2 tracking-widest uppercase">Featured Project</p>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-white group-hover:to-neon-blue transition-all duration-300">
                  {project.title}
                </h3>
                
                <div className="glass-card p-6 md:p-8 rounded-2xl mb-6 relative z-10 text-gray-300 border border-white/5 backdrop-blur-xl shadow-xl">
                  <p className="leading-relaxed">{project.description}</p>
                  
                  <div className="mt-6 flex flex-wrap gap-4 pt-6 border-t border-white/10">
                    {project.metrics.map(metric => (
                      <div key={metric} className="flex flex-col">
                        <span className="text-neon-purple font-bold text-lg">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className={`flex flex-wrap gap-3 mb-8 ${index % 2 !== 0 ? 'justify-start' : 'lg:justify-end'} font-mono text-xs text-gray-400`}>
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10">{t}</span>
                  ))}
                </div>
                
                <div className="flex gap-4 items-center">
                  <Link href={project.github} target="_blank" className="p-3 hover:text-white hover:bg-white/10 rounded-full transition-colors text-gray-400 border border-transparent hover:border-white/20">
                    <FaGithub size={22} />
                  </Link>
                  <Link href={project.demo} target="_blank" className="p-3 hover:text-neon-cyan hover:bg-neon-cyan/10 rounded-full transition-colors text-gray-400 border border-transparent hover:border-neon-cyan/20">
                    <ExternalLink size={22} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Notable Projects */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Other Notable Work</h3>
          <div className="h-1 w-16 mx-auto bg-white/20 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {minorProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden border border-white/10 hover:border-white/30 flex flex-col h-full"
            >
              <div className="w-full h-40 relative overflow-hidden bg-black/50">
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/80 z-10" />
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4 z-20">
                  <Link href="https://github.com/tanisha2601" target="_blank" className="text-white/50 hover:text-white transition-colors">
                    <FaGithub size={20} />
                  </Link>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col relative z-20 -mt-10">
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">{project.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
