"use client";

import { Testimonials } from "@/components/Testimonials";
import { motion } from "framer-motion";

export default function ReviewsPage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
       <div className="pt-12 text-center">
         <h1 className="text-5xl md:text-7xl font-extrabold pb-8">Reviews</h1>
      </div>
      <Testimonials />
    </motion.main>
  );
}
