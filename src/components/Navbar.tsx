import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Zap } from "lucide-react";
import Logo from "./Logo";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Sobre", id: "sobre" },
    { label: "Serviços", id: "servicos" },
    { label: "Portfólio", id: "portfolio" },
    { label: "Diferenciais", id: "diferenciais" },
    { label: "Fale Conosco", id: "contato" },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#020617]/85 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/20"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          id="logo-button"
          onClick={() => handleLinkClick("hero")}
          className="group focus:outline-none focus:ring-0"
        >
          <Logo size={42} />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/5 p-1 rounded-full backdrop-blur-sm">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeSection === link.id
                  ? "bg-primary-600 text-white shadow-md shadow-primary-600/20"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            id="nav-budget-btn"
            onClick={() => handleLinkClick("contato")}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-all shadow-md active:scale-95 cursor-pointer hover:shadow-white/10"
          >
            Fazer Orçamento
            <ArrowRight className="w-3.5 h-3.5 text-slate-800" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          id="mobile-menu-trigger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white focus:outline-none"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#020617]/95 border-b border-white/5 w-full overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left text-sm font-semibold py-2.5 px-4 rounded-xl transition-all ${
                    activeSection === link.id
                      ? "bg-primary-600/10 text-blue-400 border-l-2 border-primary-500"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <hr className="border-white/5 my-2" />
              <button
                id="mobile-nav-cta"
                onClick={() => handleLinkClick("contato")}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-600 to-blue-600 text-center font-bold text-sm text-white flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20 active:scale-98"
              >
                <Zap className="w-4 h-4" />
                Fazer Orçamento / Contato
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
