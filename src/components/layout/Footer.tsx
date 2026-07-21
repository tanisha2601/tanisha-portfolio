import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur-md py-12 mt-20 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-neon-purple to-transparent opacity-50" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-bold tracking-tighter mb-2">
              <span className="text-white">Tanisha</span>
            </h3>
            <p className="text-gray-400 text-sm max-w-sm text-center md:text-left">
              Building scalable web applications, AI-powered solutions, and immersive digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="https://github.com/tanisha2601"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <FaGithub size={20} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/tanisha1008/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-blue transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <FaLinkedin size={20} />
            </Link>
            <Link
              href="mailto:tanisha20080810@gmail.com"
              className="text-gray-400 hover:text-neon-purple transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <Mail size={20} />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Tanisha. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-neon-cyan">Next.js</span> & <span className="text-neon-purple">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
