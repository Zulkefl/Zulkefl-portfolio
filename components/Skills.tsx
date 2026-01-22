"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const skillGroups = [
  {
    category: "Frontend Stack",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Backend & DevOps",
    skills: ["Node.js", "Express.js", "AWS Cloud", "Docker", "REST/GraphQL"]
  },
  {
    category: "Database & Storage",
    skills: ["PostgreSQL", "MongoDB", "Redis", "SQL/NoSQL", "Firebase"]
  },
  {
    category: "Key Competencies",
    skills: ["SaaS Architecture", "API Infrastructure", "System Scalability", "Uptime Optimization"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="text-sm font-bold text-brand-yellow uppercase tracking-[0.3em] mb-6 block">Expertise Matrix</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tighter uppercase">
            KEY SKILLS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
          {skillGroups.map((group, groupIndex) => (
            <motion.div 
              key={group.category}
              initial={{ opacity: 0, x: groupIndex % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <h3 className="text-xl font-bold text-white uppercase tracking-widest border-b border-white/10 pb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, index) => (
                  <span 
                    key={skill}
                    className="px-6 py-3 rounded-full bg-brand-accent border border-white/5 text-brand-gray text-sm font-medium hover:border-brand-yellow/30 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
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
