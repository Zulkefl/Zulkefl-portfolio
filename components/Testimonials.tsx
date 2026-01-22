"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const reviews = [
  {
    name: "M. Usman",
    role: "Senior Project Manager at CloudNine Solutions",
    content: "Zulkefl is a technical powerhouse. He optimized our server response times by 40% and delivered a flawless API architecture.",
    initials: "MU"
  },
  {
    name: "Adnan Rashid",
    role: "Tech Lead at Innovate PK",
    content: "Working with Zulkefl was a game-changer. His full-stack expertise allowed us to launch our SaaS platform two weeks ahead of schedule.",
    initials: "AR"
  },
  {
    name: "Saira Bano",
    role: "Operations Director at Alpha Logic",
    content: "Highly recommended for complex system designs. He understands the balance between code performance and business needs.",
    initials: "SB"
  },
  {
    name: "Hamza Siddiqui",
    role: "Lead Engineer at Systems Ltd.",
    content: "Zulkefl is an exceptional engineer who deeply understands the nuances of distributed systems. His ability to architect scalable solutions while maintaining 99.9% uptime is truly impressive.",
    initials: "HS"
  }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div>
            <span className="text-sm font-bold text-brand-accent uppercase tracking-[0.3em] mb-6 block">Success Stories</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-text-primary leading-none tracking-tighter uppercase">
              REVIEWS
            </h2>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={prevReview}
              className="p-4 rounded-full border border-brand-border text-brand-text-primary hover:bg-brand-accent hover:text-black transition-all duration-300 shadow-premium"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextReview}
              className="p-4 rounded-full border border-brand-border text-brand-text-primary hover:bg-brand-accent hover:text-black transition-all duration-300 shadow-premium"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="max-w-4xl relative">
          <div className="text-brand-accent/5 absolute -top-24 -left-12 select-none pointer-events-none">
            <Quote size={200} />
          </div>

          <div className="relative h-[400px] md:h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 z-10"
              >
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text-primary leading-tight mb-16 italic">
                  &ldquo;{reviews[activeIndex].content}&rdquo;
                </p>

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center font-bold text-brand-accent text-xl group overflow-hidden relative shadow-premium">
                    <div className="absolute inset-0 bg-brand-accent/10 animate-pulse" />
                    <span className="relative z-10">{reviews[activeIndex].initials}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-extrabold text-brand-text-primary uppercase tracking-tight">{reviews[activeIndex].name}</h4>
                    <p className="text-sm font-bold text-brand-accent uppercase tracking-[0.2em]">{reviews[activeIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
