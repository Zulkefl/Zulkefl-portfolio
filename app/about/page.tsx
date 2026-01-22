"use client";

import AboutMe from "@/components/AboutMe";
import { Philosophy } from "@/components/Philosophy";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
      <div className="pt-12 text-center">
         <h1 className="text-5xl md:text-7xl font-extrabold pb-8">About Me</h1>
      </div>
      <Philosophy />
      <AboutMe />
    </motion.main>
  );
}
