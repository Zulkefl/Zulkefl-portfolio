"use client";

import { motion } from "framer-motion";
import { Layout, Layers, Move, SunMoon, Settings, ClipboardList } from "lucide-react";

const features = [
  {
    title: "6 Ready-Web Pages",
    description: "Clean and modern layouts, suitable for any business or product.",
    icon: Layout,
  },
  {
    title: "Figma Auto Layout",
    description: "Easily editable with responsive auto layout for seamless customization.",
    icon: Layers,
  },
  {
    title: "Pixel-Perfect Design",
    description: "Precise spacing, alignment, and visual consistency in every detail.",
    icon: Move,
  },
  {
    title: "Light & Dark Theme",
    description: "Dual theme options to enhance user experience and flexibility.",
    icon: SunMoon,
  },
  {
    title: "Fully Customizable",
    description: "Change colors, fonts, text, icons — everything can be tailored to your brand.",
    icon: Settings,
  },
  {
    title: "Well-Organized Layers",
    description: "Every layer is grouped, named, and structured for easy developer handoff.",
    icon: ClipboardList,
  },
];

export default function Features() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What You Will Get</h2>
          <p className="text-brand-dark/60 max-w-2xl mx-auto">
            A complete, professional design package — built to help you launch your project quickly and confidently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-gray-200/50 rounded-[40px] hover:bg-white transition-all group"
            >
              <div className="w-16 h-16 bg-brand-dark/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-dark group-hover:text-white transition-all">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-brand-dark/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
