"use client";

import { Services } from "@/components/Services";
import { motion } from "framer-motion";

export default function ServicesPage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
       <div className="pt-12 text-center">
         <h1 className="text-5xl md:text-7xl font-extrabold pb-8">Services</h1>
      </div>
      <Services />
    </motion.main>
  );
}
