"use client";

import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 lg:px-20 bg-brand-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center lg:text-left">
          <span className="text-sm font-bold text-brand-yellow uppercase tracking-[0.3em] mb-6 block">Let's Connect</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tighter uppercase mb-8">
            READY TO BUILD <br /> SOMETHING <br /> EXTRAORDINARY?
          </h2>
          <p className="text-xl text-brand-gray max-w-2xl leading-relaxed">
            Let's connect and transform your vision into a robust, high-performing digital reality. Reach out today for a free consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="w-full">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gray mb-3 block">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-brand-surface border border-white/5 rounded-[24px] px-8 py-5 text-base font-medium text-white outline-none focus:border-white transition-all shadow-premium"
                    placeholder="John Doe"
                  />
                </div>

                <div className="relative">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gray mb-3 block">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-brand-surface border border-white/5 rounded-[24px] px-8 py-5 text-base font-medium text-white outline-none focus:border-white transition-all shadow-premium"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gray mb-3 block">Project Type</label>
                <select 
                  className="w-full bg-brand-surface border border-white/5 rounded-[24px] px-8 py-5 text-base font-medium text-white outline-none focus:border-white transition-all appearance-none cursor-pointer shadow-premium"
                >
                  <option value="web-app">Web Application</option>
                  <option value="landing-page">Landing Page</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>

              <div className="relative">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gray mb-3 block">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-brand-surface border border-white/5 rounded-[24px] px-8 py-5 text-base font-medium text-white outline-none focus:border-white transition-all resize-none shadow-premium"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-transparent border border-brand-yellow text-brand-yellow px-12 py-5 rounded-full font-bold text-lg hover:bg-brand-yellow hover:text-black transition-all duration-300 uppercase tracking-widest relative overflow-hidden group shadow-[0_0_20px_rgba(255,206,0,0.1)] hover:shadow-[0_0_20px_rgba(255,206,0,0.3)]"
              >
                <span className="relative z-10">Schedule Consultation</span>
                {/* <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" /> Removed this as we are doing bg change */}
              </motion.button>
            </form>
          </div>

          <div className="flex flex-col justify-center gap-16 lg:pl-12">
            <div>
               <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-yellow mb-4 block">Email Me</span>
               <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight">zulkefl07@gmail.com</h3>
            </div>
            <div>
               <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-yellow mb-4 block">Call Me</span>
               <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight">+92 3319856454</h3>
            </div>
            
            <div className="pt-12 border-t border-white/5">
                <div className="flex gap-8">
                    {['GitHub', 'LinkedIn'].map((social) => (
                        <a key={social} href={social === 'GitHub' ? 'https://github.com/zulkefl' : 'https://linkedin.com/in/zulkefl'} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-brand-gray hover:text-white uppercase tracking-widest transition-colors">{social}</a>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
