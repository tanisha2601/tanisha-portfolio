"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages",
    items: ["C", "C++", "Python", "JavaScript", "TypeScript"],
    color: "from-neon-blue to-blue-600"
  },
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
    color: "from-neon-purple to-purple-600"
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
    color: "from-neon-cyan to-teal-600"
  },
  {
    category: "Database",
    items: ["MongoDB", "MongoDB Atlas"],
    color: "from-emerald-400 to-green-600"
  },
  {
    category: "AI & Tools",
    items: ["LangChain", "OpenAI APIs", "HuggingFace", "Git", "Postman", "VS Code"],
    color: "from-rose-400 to-red-600"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="heading-md mb-4 text-white">
            Technical <span className="text-gradient-cyan">Skills</span>
          </h2>
          <div className="h-1 w-24 bg-linear-to-r from-neon-cyan to-neon-blue rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group hover:border-neon-blue/50 transition-colors"
            >
              {/* Hover gradient effect */}
              <div 
                className={`absolute inset-0 bg-linear-to-br ${skillGroup.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />
              
              <h3 className="text-2xl font-bold text-white mb-6 relative z-10">
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 text-sm font-medium hover:bg-white/10 hover:text-white hover:border-white/20 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
