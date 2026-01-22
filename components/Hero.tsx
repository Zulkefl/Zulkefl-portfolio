"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useMagnetic } from "@/lib/hooks";

export function Hero() {
  const metrics = [
    { value: "2+", label: "YEARS OF ENGINEERING" },
    { value: "15+", label: "HIGH-IMPACT PROJECTS DEPLOYED" },
    { value: "99.9%", label: "SYSTEM UPTIME" },
    { value: "100%", label: "SCALABLE CODE" },
  ];

  return (
    <section className="min-h-screen pt-40 pb-20 px-6 md:px-12 lg:px-20 bg-brand-bg relative overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        
        {/* Left Column: Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <span className="text-sm font-bold text-brand-accent uppercase tracking-[0.3em] mb-6 block">Senior Full-Stack Developer</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[0.9] text-brand-text-primary mb-10 tracking-tighter uppercase">
            DRIVE <br />
            INNOVATION. <br />
            <span className="text-brand-text-secondary">SCALE <br />
            FUNCTIONALITY.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-text-secondary mb-12 max-w-lg leading-relaxed">
            I'm Zulkefl, a Senior Full-Stack Developer from Islamabad, Pakistan. Designing digital experiences that blend emotion with functionality.
          </p>

          <div className="flex flex-wrap gap-8 items-center">
            <HeroCTAButton />
          </div>
        </motion.div>

        {/* Right Column: Image */}
        <div className="relative aspect-[4/5] lg:aspect-[3/4] w-full max-w-md mx-auto lg:ml-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative w-full h-full rounded-[48px] overflow-hidden bg-brand-surface group shadow-premium border border-brand-border"
            style={{ transform: 'translateX(113px)' }}
          >
             <Image 
               src="/images/zulkefl-hero.jpeg" 
               alt="Zulkefl" 
               fill 
               className="object-cover transition-transform duration-700 group-hover:scale-110" 
               priority
             />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 via-transparent to-transparent opacity-40" />
          </motion.div>
          
          {/* Subtle Accent Tag */}
          <div className="absolute -bottom-6 -left-6 z-10">
            <div className="glassmorphism px-6 py-4 rounded-[24px] flex items-center gap-3 shadow-premium">
               <div className="w-3 h-3 bg-brand-accent rounded-full animate-pulse shadow-[0_0_10px_var(--brand-accent)]" />
               <span className="text-xs font-bold text-brand-text-primary uppercase tracking-[0.2em]">Available for projects</span>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-12 pt-16 border-t border-brand-border">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
            className="flex flex-col gap-3"
          >
            <span className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-text-primary tracking-tighter">
              {metric.value}
            </span>
            <span className="text-[10px] md:text-xs font-bold text-brand-text-secondary uppercase tracking-[0.2em] leading-tight max-w-[120px]">
              {metric.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function HeroCTAButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const { x, y } = useMagnetic(ref);

  return (
    <motion.button 
      ref={ref}
      animate={{ x, y }}
      className="bg-transparent border border-brand-accent text-brand-accent px-10 py-5 rounded-full font-extrabold text-lg flex items-center gap-2 hover:bg-brand-accent hover:text-black transition-colors duration-300 relative group overflow-hidden shadow-premium"
    >
       <span className="relative z-10 flex items-center gap-2">Start a Project <ArrowUpRight size={20} /></span>
    </motion.button>
  );
}
