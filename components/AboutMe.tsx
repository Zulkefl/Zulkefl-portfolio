"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutMe() {
  const services = [
    {
      title: "Full-Stack Development",
      description: "Building robust, scalable, and high-performance web applications using modern stacks like React, Next.js, and Node.js.",
    },
    {
      title: "API Architecture",
      description: "Designing and implementing secure, efficient, and well-documented RESTful and GraphQL API infrastructures.",
    },
    {
      title: "Cloud Solutions",
      description: "Deploying and managing applications on AWS cloud, ensuring 99.9% uptime and seamless scalability.",
    },
    {
      title: "Scalable System Design",
      description: "Designing distributed systems that handle high traffic and ensure data integrity across multiple services.",
    }
  ];

  return (
    <section id="about" className="relative py-32 px-6 md:px-12 lg:px-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Bio & Image */}
          <div className="space-y-12">
            <div className="relative aspect-square w-full max-w-md rounded-brand overflow-hidden bg-brand-accent group">
              <Image 
                src="/images/zulkefl-about.jpeg" 
                alt="Zulkefl" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-purple-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div>
                <span className="text-sm font-bold text-brand-accent uppercase tracking-[0.3em] mb-6 block">Who Am I?</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-text-primary leading-[1.1] mb-12 tracking-tighter">
                ABOUT ME
              </h2>
              <p className="text-xl text-brand-text-secondary leading-relaxed mb-12 max-w-xl">
                I'm Zulkefl, a Senior Full-Stack Developer driven by a passion for crafting exceptional digital experiences. With 2+ years of professional experience, I thrive on transforming complex challenges into elegant, high-performing web solutions.
              </p>
              <p className="text-lg text-brand-text-secondary leading-relaxed mb-12 max-w-xl opacity-80">
                My approach blends creative design with robust engineering, ensuring every project is not just functional, but also a joy to use. I'm based in Islamabad, Pakistan, serving clients worldwide.
              </p>
            </div>
          </div>

          {/* Right: Services */}
          <div className="flex flex-col gap-12">
            <h3 className="text-2xl font-bold text-brand-text-primary uppercase tracking-widest border-b border-brand-border pb-6">What Can I Do For You?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-surface p-8 rounded-[32px] border border-brand-border shadow-premium hover:border-brand-accent/30 transition-shadow duration-500"
                >
                  <h4 className="text-lg font-bold text-brand-text-primary mb-4 uppercase">{service.title}</h4>
                  <p className="text-brand-text-secondary text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
