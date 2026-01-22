'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { useRef } from 'react';
import { useMagnetic } from '@/lib/hooks';

export function Navbar() {
  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];


  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-[90%] md:w-[85%] lg:w-[80%] max-w-7xl px-8 py-5 rounded-[32px] glassmorphism shadow-premium"
    >
      {/* Logo with Yellow Dot */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-2.5 h-2.5 bg-brand-yellow rounded-full" />
          <span className="text-xl font-extrabold tracking-tight text-brand-text-primary uppercase">
            ZULKEFL
          </span>
        </Link>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-[15px] font-medium text-brand-text-secondary hover:text-brand-text-primary transition-colors duration-300"
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Contact & Socials */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex items-center gap-4 border-r border-brand-border pr-8 mr-2">
          <MagneticLink href="https://github.com/zulkefl" icon={<Github size={18} />} />
          <MagneticLink href="https://linkedin.com/in/zulkefl" icon={<Linkedin size={18} />} />
        </div>
        <MagneticEmail />
      </div>
    </motion.nav>
  );
}


function MagneticLink({ href, icon }: { href: string, icon: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { x, y } = useMagnetic(ref);

  return (
    <motion.a 
      ref={ref}
      animate={{ x, y }}
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="text-brand-text-secondary hover:text-brand-accent transition-colors p-2"
    >
      {icon}
    </motion.a>
  );
}

function MagneticEmail() {
  const ref = useRef<HTMLAnchorElement>(null);
  const { x, y } = useMagnetic(ref);

  return (
    <motion.a 
      ref={ref}
      animate={{ x, y }}
      href="mailto:zulkefl07@gmail.com" 
      className="text-brand-text-secondary hover:text-brand-text-primary text-sm font-bold transition-colors duration-300"
    >
      zulkefl07@gmail.com
    </motion.a>
  );
}
