"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "StudioBlend, Amsterdam, Netherlands",
    period: "March 2024 - Present",
    role: "Senior Systems Architect",
    description: "Orchestrating multi-region cloud shifts and optimizing high-frequency microservices.",
    tags: ["Systems Design", "Cloud Architecture"],
    offset: "0px",
  },
  {
    company: "PixelNest Labs, Toronto, Canada",
    period: "January 2022 - February 2024",
    role: "Full-Stack Engineer",
    description: "Developing robust API infrastructures and scalable frontend ecosystems for enterprise SaaS.",
    tags: ["Full-Stack", "API Engineering"],
    offset: "100px",
  },
  {
    company: "NeoTech Studio, Berlin, Germany",
    period: "June 2020 - December 2021",
    role: "Backend Developer",
    description: "Building secure, high-performance server-side logic and managing large-scale database systems.",
    tags: ["Backend", "Scalability"],
    offset: "0px",
  },
];

export default function Experience() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8">
            Discover My <br /> Creative Footprints
          </h2>
          <p className="text-brand-dark/60 max-w-sm font-medium">
            Step into my evolving design story, shaped by curiosity, challenges, and bold ideas.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ marginLeft: typeof window !== 'undefined' && window.innerWidth > 768 ? exp.offset : '0px' }}
              className="bg-gray-200/50 p-8 md:p-12 rounded-[40px] border border-black/5 max-w-3xl relative"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-1">{exp.company}</h3>
                  <p className="text-sm font-bold text-brand-dark/40 italic uppercase tracking-widest">
                    {exp.period}
                  </p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full border border-black/5 text-xs font-bold uppercase tracking-widest text-brand-dark/60">
                  {exp.tags[0]}
                </div>
              </div>

              <h4 className="text-2xl font-bold mb-4">{exp.role}</h4>
              <p className="text-brand-dark/60 leading-relaxed max-w-xl">
                {exp.description}
              </p>

              <div className="absolute bottom-8 right-8 text-xs font-bold uppercase tracking-widest text-brand-dark/40">
                {exp.tags[1]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
