"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

export function Certifications() {
  const certs = [
    {
      title: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2024"
    },
    {
      title: "Meta Front-End Developer",
      issuer: "Meta Professional Certificate",
      date: "2023"
    },
    {
      title: "Scrum Master Certification",
      issuer: "Scrum Alliance",
      date: "2023"
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="text-sm font-bold text-brand-yellow uppercase tracking-[0.3em] mb-6 block">Recognition</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tighter uppercase text-center lg:text-left">
            CERTIFICATIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="hover-card-yellow p-10 rounded-[48px] border border-white/5 bg-transparent transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Award size={80} className="text-brand-yellow group-hover:text-black" />
              </div>

              <div className="w-14 h-14 rounded-2xl bg-brand-yellow/10 flex items-center justify-center mb-8 group-hover:bg-black/10 transition-colors">
                <Award size={28} className="text-brand-yellow group-hover:text-black" />
              </div>
              
              <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-tight group-hover:text-black">{cert.title}</h4>
              <p className="text-brand-gray text-sm font-medium mb-6 uppercase tracking-widest group-hover:text-black/80">{cert.issuer}</p>
              
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] group-hover:text-black/60">
                Verified Achievement • {cert.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
