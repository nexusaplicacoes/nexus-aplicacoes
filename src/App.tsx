import { useState, useEffect } from "react";
import { Sparkle, CheckCheck, MessageSquare, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Layout components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Diferenciais from "./components/Diferenciais";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Intersection Observer to trace scroll positions and highlight active Navbar links
  useEffect(() => {
    const sections = ["hero", "sobre", "servicos", "portfolio", "diferenciais", "contato"];
    const observersStore: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOption = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Trigger active link when centered on screen
      threshold: 0
    };

    const observer = new IntersectionObserver(handleIntersect, observerOption);

    sections.forEach((secId) => {
      const el = document.getElementById(secId);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020617] text-white font-sans antialiased overflow-hidden selection:bg-blue-600 selection:text-white">
      {/* Decorative subtle background mesh */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-blue-900/10 rounded-full blur-[160px] opacity-40" />
      </div>

      {/* Static Navbar */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main interactive landing page layout sections */}
      <main className="relative z-10">
        <Hero onScrollToSection={handleNavigate} />
        <About />
        <Services onScrollToBudget={() => handleNavigate("contato")} />
        <Portfolio />
        <Diferenciais />
        <ContactForm />
      </main>

      {/* Footer information section */}
      <Footer />

      {/* Floating toast notifications for simulation updates */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-[#0f172a] border border-blue-500/30 p-5 rounded-2xl shadow-2xl max-w-sm flex items-start gap-3.5 backdrop-blur-md font-sans"
          >
            <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20 shrink-0">
              <CheckCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-xs font-bold text-white block">Viabilidade Técnica Solicitada</span>
              <p className="text-[11px] text-slate-300 mt-1 leading-normal">{toastMessage}</p>
              <div className="flex items-center gap-1.5 mt-2.5 text-[9px] font-mono font-bold text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>AGUARDANDO CONEXÃO DO DESENVOLVEDOR</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar Quick Action floats */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:flex flex-col gap-2">
        <a
          href="https://wa.me/5511979619004?text=Olá!%20Estava%20olhando%20o%20site%2520da%2520Nexus%2520e%2520gostaria%2520de%2520um%2520orçamento."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/30 shadow-lg flex items-center justify-center text-white transition-all cursor-pointer hover:scale-105 active:scale-95 group"
          title="Falar no WhatsApp"
        >
          <PhoneCall className="w-5 h-5" />
          <span className="absolute left-14 bg-slate-900 border border-white/5 text-[10px] text-slate-300 font-mono font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
            Suporte via WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
