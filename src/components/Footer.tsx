import { MessageCircle, Mail, ArrowUp, Instagram } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#020617] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      
      {/* Visual neon lines decoration line */}
      <div className="absolute top-0 inset-x-0 h-[10px] bg-gradient-to-r from-blue-700/0 via-blue-600/20 to-indigo-700/0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start text-left relative z-10">
        
        {/* Brand Column (Takes 4 cols) */}
        <div className="md:col-span-4 space-y-6">
          <button
            onClick={handleScrollToTop}
            className="group focus:outline-none focus:ring-0 cursor-pointer"
          >
            <Logo size={42} />
          </button>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Especialistas em projetar e criar sistemas fáceis de usar, aplicativos para celular e soluções digitais sob medida para o seu negócio crescer de forma simples.
          </p>
        </div>

        {/* Link Col 1: Services (Takes 3 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-mono font-extrabold tracking-widest text-slate-200 uppercase">
            Soluções
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
            <li><span className="hover:text-white transition-colors cursor-pointer">Sistemas Web Customizados</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Aplicativos iOS / Android</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Criação de Landing Pages</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Mecanismos de Analytics</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Automações Corporativas</span></li>
          </ul>
        </div>

        {/* Link Col 2: Institutional (Takes 2 cols) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-mono font-extrabold tracking-widest text-[#2563EB] uppercase">
            Nexus
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
            <li><button onClick={() => { const el = document.getElementById("sobre"); el?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer">Quem Somos</button></li>
            <li><button onClick={() => { const el = document.getElementById("servicos"); el?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer">Serviços</button></li>
            <li><button onClick={() => { const el = document.getElementById("portfolio"); el?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer">Portfólio</button></li>
            <li><button onClick={() => { const el = document.getElementById("diferenciais"); el?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer">Diferenciais</button></li>
            <li><button onClick={() => { const el = document.getElementById("contato"); el?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer">Agendar Reunião</button></li>
          </ul>
        </div>

        {/* Link Col 3: Direct contact details (Takes 3 cols) */}
        <div className="md:col-span-3 space-y-4 font-sans text-xs text-slate-400">
          <h4 className="text-xs font-mono font-extrabold tracking-widest text-slate-200 uppercase">
            Atendimento
          </h4>
          <ul className="space-y-3.5">
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-blue-400" />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nexusaplicacoes@gmail.com&su=Solicita%C3%A7%C3%A3o%20de%20Or%C3%A7amento%20-%20Nexus%20Aplica%C3%A7%C3%B5es&body=Ol%C3%A1%20Equipe%20Nexus%2C%0A%0AGostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20desenvolvimento%20de%20um%20projeto%20de%20software%20ou%20aplicativo%20personalizado.%20Seguem%20abaixo%20algumas%20informa%C3%A7%C3%B5es%20iniciais%20sobre%20a%20minha%20ideia%3A%0A%0A-%20Nome%20%2F%20Empresa%3A%20%0A-%20Tipo%20de%20Solu%C3%A7%C3%A3o%20(Web%2FMobile%2FAutoma%C3%A7%C3%A3o)%3A%20%0A-%20Descri%C3%A7%C3%A3o%20Principal%20(O%20que%20o%20sistema%20deve%20fazer)%3A%20%0A-%20Prazo%20e%20Expectativa%20de%20In%C3%ADcio%3A%20%0A%0ANo%20aguardo%20de%20um%20contato%20para%20prosseguirmos%20com%20a%20an%C3%A1lise%20e%20proposta.%0A%0AAtenciosamente%2C"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                nexusaplicacoes@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-pink-400" />
              <a href="https://instagram.com/nexus.aplicacoes" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">@nexus.aplicacoes</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <a href="https://wa.me/5511979619004" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">+55 (11) 97961-9004</a>
            </li>
          </ul>
        </div>

      </div>

      <hr className="border-white/5 my-12 max-w-7xl mx-auto" />

      {/* Copyright block and top floating button */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-mono">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span>
            © {currentYear} Nexus Aplicações Inteligentes Ltda.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 hover:text-white transition-all cursor-pointer font-bold uppercase text-[9px] tracking-wider"
          >
            Subir
            <ArrowUp className="w-3 h-3 text-blue-400" />
          </button>
        </div>
      </div>

    </footer>
  );
}
