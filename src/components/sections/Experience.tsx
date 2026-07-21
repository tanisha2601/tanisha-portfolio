"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Nayoda",
    date: "Recent",
    description: "Worked on MERN applications, REST APIs, JWT authentication, MongoDB integration, bug fixing, and feature development.",
    skills: ["React.js", "Node.js", "MongoDB", "Express", "JWT"],
  },
  {
    role: "Web Developer Intern",
    company: "InAmigos Foundation",
    date: "Past",
    description: "Built responsive websites, integrated APIs, improved performance, and collaborated with diverse teams.",
    skills: ["HTML/CSS", "JavaScript", "API Integration", "Performance Optimization"],
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="heading-md mb-4 text-white">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="h-1 w-24 bg-linear-to-r from-neon-purple to-neon-blue rounded-full" />
        </motion.div>

        <div className="relative border-l border-white/10 ml-6 md:ml-12 space-y-16 py-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node */}
              <div className="absolute -left-6 md:-left-7 top-0 p-3 rounded-full bg-background border border-white/20 text-neon-purple shadow-[0_0_10px_rgba(176,38,255,0.3)]">
                <Briefcase size={20} />
              </div>

              <div className="glass-card p-6 md:p-8 rounded-2xl group hover:border-neon-purple/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-neon-purple transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-gray-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 w-fit">
                    {exp.date}
                  </span>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded bg-neon-purple/10 text-neon-purple text-xs font-medium border border-neon-purple/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
