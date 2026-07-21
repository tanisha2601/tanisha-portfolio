"use client";

import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import Link from "next/link";

const socials = [
  { name: "GitHub", icon: <FaGithub size={24} />, href: "https://github.com/tanisha2601", color: "hover:bg-white hover:text-black" },
  { name: "LinkedIn", icon: <FaLinkedin size={24} />, href: "https://www.linkedin.com/in/tanisha1008/", color: "hover:bg-[#0077B5] hover:text-white" },
  { name: "Email", icon: <Mail size={24} />, href: "mailto:tanisha20080810@gmail.com", color: "hover:bg-neon-purple hover:text-white" }
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formRef.current) return;

  setIsSubmitting(true);
  setStatus("idle");

  console.log(
    "SERVICE:",
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
  );

  console.log(
    "TEMPLATE:",
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  );

  console.log(
    "PUBLIC:",
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  );

  try {
    await emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      formRef.current,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    );

    setStatus("success");
    formRef.current.reset();
  } catch (error) {
    console.error("EmailJS Error:", error);
    alert(JSON.stringify(error));
    setStatus("error");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-neon-blue/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="heading-md mb-4 text-white">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <div className="h-1 w-24 bg-linear-to-r from-neon-purple to-neon-blue rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl text-lg">
            Whether you have a project in mind, an internship opportunity, or just want to say hi—my inbox is always open!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-white mb-2">My Digital Presence</h3>
            <p className="text-gray-400 mb-6">Connect with me across the web.</p>
            
            <div className="grid grid-cols-1 gap-4">
              {socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  className={`glass-card p-6 rounded-2xl flex items-center gap-6 group transition-all duration-300 border border-white/10 hover:-translate-y-1 ${social.color}`}
                >
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 group-hover:bg-transparent group-hover:border-transparent transition-colors">
                    {social.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{social.name}</h4>
                    <p className="text-sm opacity-60">Follow on {social.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass-card p-8 md:p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 blur-[50px] -z-10" />
              
              <h3 className="text-2xl font-bold text-white mb-8">Send me a message</h3>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="user_name"
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all placeholder:text-gray-600"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="user_email"
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all placeholder:text-gray-600"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all resize-none placeholder:text-gray-600"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>
                
                {status === 'success' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 bg-green-400/10 p-4 rounded-xl">
                    <CheckCircle2 size={20} />
                    <span>Message sent successfully! I'll get back to you soon.</span>
                  </motion.div>
                )}
                
                {status === 'error' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-xl">
                    <AlertCircle size={20} />
                    <span>Oops! Something went wrong. Please try again or email me directly.</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative overflow-hidden rounded-2xl p-px"
                >
                  <span className="absolute inset-0 bg-linear-to-r from-neon-blue via-neon-cyan to-neon-purple opacity-70 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-background/90 backdrop-blur-sm px-8 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all group-hover:bg-transparent text-white font-bold text-lg">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </div>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
