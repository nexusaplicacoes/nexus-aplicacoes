import React from "react";
import { Mail, MessageCircle, Sparkles, Instagram, ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  return (
    <section id="contato" className="py-24 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Dynamic visual tech matrix background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VAMOS CONVERSAR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-6">
            Pronto para transformar sua empresa?
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Fale diretamente com o nosso time de especialistas. Agende uma conversa rápida e sem compromisso para tirarmos a sua ideia do papel e desenharmos o sistema perfeito para o seu negócio.
          </p>
        </div>

        {/* DIRECT CHANNELS SECTION */}
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-10">
            {/* Whatsapp */}
            <a
              href="https://wa.me/5511979619004?text=Olá!%20Estava%20olhando%20o%20site%20da%20Nexus%20e%20gostaria%20de%20um%20orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="relative group flex flex-col items-center justify-between text-center p-8 sm:p-10 rounded-[32px] bg-slate-900/30 backdrop-blur-md border border-white/5 hover:border-emerald-500/30 hover:bg-slate-900/60 transition-all duration-500 ease-out cursor-pointer hover:shadow-[0_20px_50px_rgba(16,185,129,0.05)]"
            >
              {/* Glow Behind */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/12 group-hover:scale-125 transition-all duration-500 ease-out" />
              
              {/* Absolute Link Indicator */}
              <div className="absolute top-6 right-6 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="flex flex-col items-center w-full">
                {/* Tech Glowing Circle Container */}
                <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl blur-sm group-hover:scale-110 transition-transform duration-500" />
                  <div className="relative w-14 h-14 rounded-2xl bg-slate-950 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-inner z-10 group-hover:border-emerald-400/50 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all duration-500">
                    <MessageCircle className="w-6 h-6 fill-emerald-500/5" />
                  </div>
                </div>

                <span className="text-[10px] font-mono tracking-[0.2em] text-slate-400 uppercase font-semibold">WHATSAPP COMERCIAL</span>
                <span className="text-lg sm:text-xl font-bold text-white block mt-2.5 group-hover:text-emerald-400 transition-colors duration-300 tracking-tight">
                  +55 (11) 97961-9004
                </span>
                <p className="text-xs text-slate-400 group-hover:text-slate-300 mt-3 leading-relaxed max-w-[260px] transition-colors duration-300">
                  A forma mais rápida de conversar. Fale diretamente com quem programa e desenvolve seu sistema, de forma dinâmica e descomplicada.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 mt-8 bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full w-fit mx-auto group-hover:bg-emerald-500/15 group-hover:border-emerald-400/30 transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Retorno médio em 8 minutos
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/nexus.aplicacoes"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group flex flex-col items-center justify-between text-center p-8 sm:p-10 rounded-[32px] bg-slate-900/30 backdrop-blur-md border border-white/5 hover:border-pink-500/30 hover:bg-slate-900/60 transition-all duration-500 ease-out cursor-pointer hover:shadow-[0_20px_50px_rgba(236,72,153,0.05)]"
            >
              {/* Glow Behind */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-pink-500/12 group-hover:scale-125 transition-all duration-500 ease-out" />
              
              {/* Absolute Link Indicator */}
              <div className="absolute top-6 right-6 text-slate-600 group-hover:text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="flex flex-col items-center w-full">
                {/* Tech Glowing Circle Container */}
                <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                  <div className="absolute inset-0 bg-pink-500/10 rounded-2xl blur-sm group-hover:scale-110 transition-transform duration-500" />
                  <div className="relative w-14 h-14 rounded-2xl bg-slate-950 border border-pink-500/20 flex items-center justify-center text-pink-400 shadow-inner z-10 group-hover:border-pink-400/50 group-hover:shadow-[0_0_15px_rgba(236,72,153,0.25)] transition-all duration-500">
                    <Instagram className="w-6 h-6" />
                  </div>
                </div>

                <span className="text-[10px] font-mono tracking-[0.2em] text-slate-400 uppercase font-semibold">INSTAGRAM</span>
                <span className="text-lg sm:text-xl font-bold text-white block mt-2.5 group-hover:text-pink-400 transition-colors duration-300 tracking-tight">
                  @nexus.aplicacoes
                </span>
                <p className="text-xs text-slate-400 group-hover:text-slate-300 mt-3 leading-relaxed max-w-[260px] transition-colors duration-300">
                  Acompanhe nosso laboratório de produtos digitais, cases de sucesso regionais e atualizações de design exclusivos.
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-bold text-pink-400 mt-8 bg-pink-500/10 border border-pink-500/20 px-4 py-1.5 rounded-full w-fit mx-auto group-hover:bg-pink-500/15 group-hover:border-pink-400/30 transition-all duration-300">
                Siga nossas postagens
              </div>
            </a>

            {/* Email */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nexusaplicacoes@gmail.com&su=Solicita%C3%A7%C3%A3o%20de%20Or%C3%A7amento%20-%20Nexus%20Aplica%C3%A7%C3%B5es&body=Ol%C3%A1%20Equipe%20Nexus%2C%0A%0AGostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20o%20desenvolvimento%20de%20um%20projeto%20de%20software%20ou%20aplicativo%20personalizado.%20Seguem%20abaixo%20algumas%20informa%C3%A7%C3%B5es%20iniciais%20sobre%20a%20minha%20ideia%3A%0A%0A-%20Nome%20%2F%20Empresa%3A%20%0A-%20Tipo%20de%20Solu%C3%A7%C3%A3o%20(Web%2FMobile%2FAutoma%C3%A7%C3%A3o)%3A%20%0A-%20Descri%C3%A7%C3%A3o%20Principal%20(O%20que%20o%20sistema%20deve%20fazer)%3A%20%0A-%20Prazo%20e%20Expectativa%20de%20In%C3%ADcio%3A%20%0A%0ANo%20aguardo%20de%20um%20contato%20para%20prosseguirmos%20com%20a%20an%C3%A1lise%20e%20proposta.%0A%0AAtenciosamente%2C"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group flex flex-col items-center justify-between text-center p-8 sm:p-10 rounded-[32px] bg-slate-900/30 backdrop-blur-md border border-white/5 hover:border-blue-500/30 hover:bg-slate-900/60 transition-all duration-500 ease-out cursor-pointer hover:shadow-[0_20px_50px_rgba(59,130,246,0.05)]"
            >
              {/* Glow Behind */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/12 group-hover:scale-125 transition-all duration-500 ease-out" />
              
              {/* Absolute Link Indicator */}
              <div className="absolute top-6 right-6 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="flex flex-col items-center w-full">
                {/* Tech Glowing Circle Container */}
                <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                  <div className="absolute inset-0 bg-blue-500/10 rounded-2xl blur-sm group-hover:scale-110 transition-transform duration-500" />
                  <div className="relative w-14 h-14 rounded-2xl bg-slate-950 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-inner z-10 group-hover:border-blue-400/50 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] transition-all duration-500">
                    <Mail className="w-6 h-6" />
                  </div>
                </div>

                <span className="text-[10px] font-mono tracking-[0.2em] text-slate-400 uppercase font-semibold">EMAIL</span>
                <span className="text-[14px] xs:text-base md:text-[13px] lg:text-base font-bold text-white block mt-2.5 group-hover:text-blue-400 transition-colors duration-300 tracking-tighter">
                  nexusaplicacoes@gmail.com
                </span>
                <p className="text-xs text-slate-400 group-hover:text-slate-300 mt-3 leading-relaxed max-w-[260px] transition-colors duration-300">
                  Escreva os requisitos técnicos ou detalhes específicos do seu modelo operacional e retornamos com planos analíticos completos.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-bold text-blue-400 mt-8 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full w-fit mx-auto group-hover:bg-blue-500/15 group-hover:border-blue-400/30 transition-all duration-300">
                Retorno no mesmo dia
              </div>
            </a>
          </div>

          {/* Bottom guarantee tagline */}
          <div className="text-center bg-[#0f172a]/20 border border-white/5 rounded-2xl p-6">
            <span className="text-[10px] text-blue-400 font-mono font-bold tracking-wider block uppercase mb-1">BOUTIQUE DESIGN STUDIO</span>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Você tem controle total sobre o código e design do seu projeto. Entregamos seu software livre de taxas surpresas, com garantia absoluta de 12 meses e suporte humano via WhatsApp dedicado.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
