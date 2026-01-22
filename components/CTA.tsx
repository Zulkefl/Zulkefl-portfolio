"use client";

import { motion } from "framer-motion";
import { MoveUpRight, Github, Linkedin, Mail, Globe } from "lucide-react";
import { useRef } from "react";
import { useMagnetic } from "@/lib/hooks";

export function CTA() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-4 block">Ready to Build</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-12 uppercase text-brand-text-primary">
            ENGINEERING THE <br /> FUTURE TOGETHER
          </h2>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Dashed Path (SVG) placeholder */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 100C150 150 300 50 400 200C500 350 300 450 450 550" stroke="black" strokeWidth="2" strokeDasharray="8 8" />
            </svg>
          </div>

          {/* Left Content: Journey Text */}
          <div className="space-y-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex gap-6 items-start"
            >
              <div className="mt-1 text-brand-accent">
                <Github size={32} />
              </div>
              <p className="text-brand-text-secondary font-medium leading-relaxed">
                My engineering journey began with a simple curiosity: <strong>How do systems scale?</strong> This question drove me to master distributed architectures and performance optimization.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex gap-6 items-start"
            >
              <div className="mt-1 text-brand-accent">
                <Linkedin size={32} />
              </div>
              <p className="text-brand-text-secondary font-medium leading-relaxed">
                I believe that code quality is not just about syntax, but about creating systems that are resilient, secure, and maintainable. Every architectural decision I make is rooted in long-term stability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex lg:translate-x-12 gap-6 items-start"
            >
              <div className="mt-1 text-brand-accent">
                <Mail size={32} />
              </div>
              <p className="text-brand-text-secondary font-medium leading-relaxed italic">
                From orchestrating CI/CD pipelines to developing high-frequency API gateways, I've consistently delivered 99.9% uptime and enterprise-grade security for global clients.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex lg:translate-x-24 gap-6 items-start"
            >
              <div className="mt-1 text-brand-accent">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path d="M12 2L14.4 9.6H22L15.8 14.4L18.2 22L12 17.2L5.8 22L8.2 14.4L2 9.6H9.6L12 2Z" />
                </svg>
              </div>
              <p className="text-brand-text-secondary font-medium leading-relaxed text-lg">
                Today, I architect systems for reliability and scale. Let's build the next generation of digital infrastructure together.
              </p>
            </motion.div>

            <div className="pt-12 lg:translate-x-32 flex flex-wrap gap-6 items-center">
              <CTAButton />
              
              <div className="flex gap-6">
                <MagneticIcon href="https://github.com/zulkefl" icon={<Github size={24} />} />
                <MagneticIcon href="https://linkedin.com/in/zulkefl" icon={<Linkedin size={24} />} />
              </div>
            </div>
          </div>

          {/* Right Content: World Map Illustration */}
          <div className="relative h-[600px] hidden lg:flex items-center justify-center">
            <WorldMap />
          </div>
        </div>
      </div>
    </section>
  );
}

function CTAButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const { x, y } = useMagnetic(ref);

  return (
    <motion.button 
      ref={ref}
      animate={{ x, y }}
      className="group flex items-center gap-3 px-8 py-4 bg-brand-accent text-black rounded-full text-sm font-extrabold hover:bg-brand-text-primary hover:text-brand-bg transition-colors shadow-premium"
    >
      START A PROJECT
      <MoveUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
    </motion.button>
  );
}

function MagneticIcon({ href, icon }: { href: string, icon: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { x, y } = useMagnetic(ref);

  return (
    <motion.a 
      ref={ref}
      animate={{ x, y }}
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="text-brand-text-secondary hover:text-brand-accent transition-colors p-4 rounded-full border border-brand-border bg-brand-surface shadow-premium"
    >
      {icon}
    </motion.a>
  );
}

function WorldMap() {
  return (
    <div className="relative opacity-20 hover:opacity-40 transition-opacity duration-1000">
      <Globe size={400} strokeWidth={0.5} className="text-brand-accent animate-pulse" />
      <div className="absolute inset-0 flex items-center justify-center">
         <div className="w-full h-full relative">
            {/* Simple dots scattered to represent global clients */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
                transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
                className="absolute w-2 h-2 bg-brand-accent rounded-full shadow-[0_0_10px_var(--brand-accent)]"
                style={{
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                }}
              />
            ))}
         </div>
      </div>
    </div>
  );
}
