"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Enterprise SaaS Ecosystem",
    category: "System Architecture",
    description: "Architected a multi-tenant SaaS platform handling 1M+ monthly requests. Implemented microservices with Node.js, customized Redis caching layers, and orchestrated AWS infrastructure via Terraform for 99.9% availability.",
    image: "/system-architecture.png",
  },
  {
    title: "High-Frequency API Gateway",
    category: "Backend Engineering",
    description: "Developed a low-latency API gateway using GraphQL and TypeScript. Optimized database queries and implemented rate limiting, JWT-based RBAC, and comprehensive logging for enterprise-grade security.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Distributed Fintech Platform",
    category: "Full-Stack engineering",
    description: "Built a secure financial transaction system with real-time audit trails. Utilized Next.js for high-speed frontend and integrated complex third-party payment APIs with strictly typed validation layers.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div>
            <span className="text-sm font-bold text-brand-accent uppercase tracking-[0.3em] mb-6 block">Success Stories</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-text-primary leading-none tracking-tighter uppercase">
              MY PORTFOLIO
            </h2>
          </div>
          
          <button className="flex items-center gap-3 text-brand-text-primary font-bold group hover:text-brand-accent transition-colors duration-300">
            View All Projects <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group cursor-pointer"
            >
              <div className="p-6 rounded-[40px] bg-transparent hover-card-yellow transition-all duration-500 h-full border border-transparent hover:border-brand-border/20">
                <div className="aspect-[4/3] rounded-[32px] overflow-hidden mb-6 bg-brand-surface relative border border-white/5 shadow-inner">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100" 
                  />
                  
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                     <div className="p-3 bg-white rounded-full text-black shadow-2xl">
                        <ArrowUpRight size={20} />
                     </div>
                  </div>
                </div>

                <div className="space-y-3 px-2">
                  {(project.title === "Enterprise SaaS Ecosystem" || project.category === "System Architecture") && (
                    <div className="w-full h-1 bg-linear-to-r from-brand-accent/0 via-brand-accent/50 to-brand-accent/0 mb-4 opacity-50" />
                  )}
                  
                  <span className="text-[10px] font-bold text-brand-accent uppercase tracking-[0.2em] group-hover:text-black/60">{project.category}</span>
                  <h3 className="text-2xl font-extrabold text-brand-text-primary group-hover:text-black transition-colors duration-300 uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-brand-text-secondary leading-relaxed opacity-80 group-hover:opacity-100 group-hover:text-black/80 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
