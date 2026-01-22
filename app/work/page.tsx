"use client";

import { Projects } from "@/components/Projects";
import { Certifications } from "@/components/Certifications";
import { motion } from "framer-motion";

export default function WorkPage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
       <div className="pt-12 text-center">
         <h1 className="text-5xl md:text-7xl font-extrabold pb-8">My Work</h1>
      </div>
      <Projects />
      <Certifications />
    </motion.main>
  );
}
