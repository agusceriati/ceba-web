import { MotionConfig } from "motion/react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Signals } from "@/components/sections/Signals";
import { Services } from "@/components/sections/Services";
import { Demo } from "@/components/sections/Demo";
import { Method } from "@/components/sections/Method";
import { Project } from "@/components/sections/Project";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { LeadProvider } from "@/lib/lead-context";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LeadProvider>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Signals />
          <Services />
          <Demo />
          <Method />
          <Project />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </LeadProvider>
    </MotionConfig>
  );
}
