"use client";

import { motion } from "framer-motion";

export function Philosophy() {
  const steps = [
    {
      title: "Discovery & System Architecture",
      description: "Analyzing requirements to design scalable database schemas and system flowcharts.",
      number: "01"
    },
    {
      title: "API & Backend Engineering",
      description: "Building robust server-side logic, secure authentication, and optimized REST/GraphQL endpoints.",
      number: "02"
    },
    {
      title: "Performance-First Frontend",
      description: "Developing high-speed, responsive interfaces using Next.js and advanced state management.",
      number: "03"
    },
    {
      title: "Quality Assurance & Testing",
      description: "Implementing unit, integration, and end-to-end testing to ensure a bug-free production environment.",
      number: "04"
    },
    {
      title: "Deployment & CI/CD Pipelines",
      description: "Automating the deployment process using Docker, GitHub Actions, and AWS for 99.9% uptime.",
      number: "05"
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="text-sm font-bold text-brand-yellow uppercase tracking-[0.3em] mb-6 block">Our Roadmap</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tighter uppercase">
            MY DEVELOPMENT <br /> PHILOSOPHY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-3xl bg-brand-bg border border-white/5 hover:bg-brand-accent/30 hover:border-brand-yellow transition-all duration-500"
            >
              <div className="text-brand-gray/30 text-5xl font-black mb-6 group-hover:text-brand-yellow/50 transition-colors duration-500">
                {step.number}
              </div>
              <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-tight group-hover:text-brand-yellow transition-colors duration-500">
                {step.title}
              </h4>
              <p className="text-brand-gray text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
