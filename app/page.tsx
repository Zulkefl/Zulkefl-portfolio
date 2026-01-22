import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import AboutMe from "@/components/AboutMe";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-bg text-white selection:bg-brand-yellow selection:text-brand-dark pb-24">
      <div className="relative">
        <Hero />
        <Philosophy />
        <AboutMe />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
      </div>
    </main>
  );
}
