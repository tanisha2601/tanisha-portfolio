"use client";

import { motion } from "framer-motion";
import { GitPullRequest, GitCommit, Star, Users, FolderDot, BookOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useEffect, useState } from "react";
import Link from "next/link";

interface GithubData {
  public_repos: number;
  followers: number;
  following: number;
  repos: any[];
}

const journeyCards = [
  { title: "8+ Projects Built", desc: "From hyper-local marketplaces to AI assistants.", icon: <FolderDot size={24} /> },
  { title: "2 Internships Completed", desc: "Gained real-world experience in full-stack development.", icon: <Users size={24} /> },
  { title: "MERN Stack Developer", desc: "Expertise in MongoDB, Express, React, and Node.js.", icon: <BookOpen size={24} /> },
  { title: "Exploring Agentic AI", desc: "Integrating intelligent agents into modern web apps.", icon: <Star size={24} /> }
];

export default function GitHubStats() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGithub() {
      try {
        const userRes = await fetch("https://api.github.com/users/tanisha2601");
        const userData = await userRes.json();
        
        const reposRes = await fetch("https://api.github.com/users/tanisha2601/repos?sort=updated&per_page=4");
        const reposData = await reposRes.json();
        
        setData({
          public_repos: userData.public_repos || 0,
          followers: userData.followers || 0,
          following: userData.following || 0,
          repos: reposData || []
        });
      } catch (error) {
        console.error("Failed to fetch GitHub data:", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchGithub();
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <FaGithub size={32} className="text-white" />
            <h2 className="heading-md text-white">
              GitHub & <span className="text-gradient">Journey</span>
            </h2>
          </div>
          <div className="h-1 w-24 bg-linear-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="glass-card p-8 rounded-4xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <FaGithub size={120} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-8">@tanisha2601</h3>
              
              {loading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-12 bg-white/5 rounded-xl w-full" />
                  <div className="h-12 bg-white/5 rounded-xl w-full" />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="glass p-4 rounded-xl border border-white/5 text-center hover:border-neon-blue/30 transition-colors">
                    <div className="text-3xl font-black text-white">{data?.public_repos}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Repositories</div>
                  </div>
                  <div className="glass p-4 rounded-xl border border-white/5 text-center hover:border-neon-purple/30 transition-colors">
                    <div className="text-3xl font-black text-white">{data?.followers}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Followers</div>
                  </div>
                </div>
              )}
              
              <h4 className="text-lg font-bold text-white mb-4">Recent Activity</h4>
              <div className="space-y-3">
                {loading ? (
                   [1,2,3].map(i => <div key={i} className="h-16 bg-white/5 rounded-xl w-full animate-pulse" />)
                ) : (
                  data?.repos?.map((repo: any) => (
                    <Link 
                      href={repo.html_url} 
                      target="_blank" 
                      key={repo.id}
                      className="block glass p-4 rounded-xl border border-white/5 hover:border-neon-cyan/30 transition-all hover:-translate-y-1 group"
                    >
                      <div className="flex justify-between items-center">
                        <div className="font-medium text-white group-hover:text-neon-cyan transition-colors">{repo.name}</div>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Star size={12} /> {repo.stargazers_count}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1 truncate">{repo.description || "No description provided."}</div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </motion.div>

          {/* Developer Journey */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-8 px-2">Developer Journey</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {journeyCards.map((card, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
                    className="glass-card p-8 rounded-4xl border border-white/10 hover:border-neon-blue/40 transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                      {card.icon}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{card.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
