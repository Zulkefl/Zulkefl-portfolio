"use client";

import { Contact } from "@/components/Contact";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
       <div className="pt-12 text-center">
         <h1 className="text-5xl md:text-7xl font-extrabold pb-8">Contact</h1>
      </div>
      <Contact />
    </motion.main>
  );
}
