"use client";

import { motion } from "framer-motion";
import {
  Search,
  Smartphone,
  PenTool,
  Rocket,
  LayoutGrid,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    title: "Full-Stack Development",
    icon: Smartphone,
    color: "group-hover:text-brand-yellow",
  },
  {
    title: "API Infrastructure",
    icon: Search,
    color: "group-hover:text-purple-400",
  },
  {
    title: "SaaS Architecture",
    icon: LayoutGrid,
    color: "group-hover:text-lime-400",
  },
  {
    title: "Cloud & DevOps",
    icon: Rocket,
    color: "group-hover:text-blue-400",
  },
  {
    title: "Scalable System Design",
    icon: LayoutGrid,
    color: "group-hover:text-pink-400",
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 lg:px-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-sm font-bold text-brand-yellow uppercase tracking-[0.3em] mb-6 block">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tighter uppercase">
            HOW I DRIVE <br /> INNOVATION.
          </h2>
        </div>

        <div className="flex flex-col">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group py-8 border-b border-white/10 flex items-center justify-between hover:bg-white/5 px-4 transition-colors duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-6 md:gap-8">
                <span className="text-brand-gray/30 font-mono text-sm md:text-base">
                  0{index + 1}
                </span>
                <div className="flex items-center gap-4">
                  <service.icon
                    className={`w-6 h-6 md:w-8 md:h-8 text-brand-gray group-hover:text-brand-yellow transition-colors duration-300`}
                  />
                  <h3 className="text-xl md:text-3xl font-bold text-white uppercase tracking-tight group-hover:text-brand-yellow transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>
              </div>

              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-yellow group-hover:bg-brand-yellow/10 transition-all duration-300">
                 <ChevronRight
                    size={20}
                    className="text-brand-gray group-hover:text-brand-yellow group-hover:-rotate-45 transition-all duration-300"
                  />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
