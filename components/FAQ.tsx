"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export function FAQ() {
  const faqs = [
    {
      q: "How do you ensure app security?",
      a: "I implement JWT-based authentication, CSRF protection, and SQL injection prevention as standard protocols. For enterprise applications, I also integrate OAuth2, rate limiting, and automated security scanning in the CI/CD pipeline."
    },
    {
      q: "What is your approach to system scalability?",
      a: "I architect systems using microservices or modular monoliths, utilizing Redis for caching, load balancers for traffic distribution, and database indexing/partitioning to ensure high performance under heavy load."
    },
    {
      q: "How do you maintain 99.9% uptime?",
      a: "By leveraging AWS infrastructure (EC2, S3, RDS), implementing Docker containerization, and setting up automated health checks and auto-scaling groups that react to traffic fluctuations in real-time."
    },
    {
      q: "Which API standards do you follow?",
      a: "I prioritize REST and GraphQL following industry best practices like OpenAPI/Swagger documentation, strict typing with TypeScript, and comprehensive integration testing to ensure data integrity."
    },
    {
      q: "Do you integrate CI/CD pipelines?",
      a: "Yes, I automate every deployment using GitHub Actions or Jenkins. This includes automated unit testing, linting, and staged deployments to ensure that only bug-free code reaches the production environment."
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="mb-24 text-center">
          <span className="text-sm font-bold text-brand-yellow uppercase tracking-[0.3em] mb-6 block">Got Questions?</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tighter uppercase">
            EVERYTHING YOU <br /> NEED TO KNOW
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ faq, index }: { faq: { q: string, a: string }, index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-brand-accent rounded-[32px] overflow-hidden border border-white/5"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-10 py-8 flex items-center justify-between text-left group"
      >
        <span className="text-lg md:text-xl font-bold text-white uppercase tracking-tight group-hover:text-brand-yellow transition-colors duration-300">
          {faq.q}
        </span>
        <div className={`p-2 rounded-full transition-all duration-500 ${isOpen ? 'bg-brand-yellow text-brand-dark rotate-180' : 'bg-white/5 text-white'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <div className="px-10 pb-10 text-brand-gray leading-relaxed text-lg max-w-3xl border-t border-white/5 pt-6">
          {faq.a}
        </div>
      </motion.div>
    </motion.div>
  );
}
