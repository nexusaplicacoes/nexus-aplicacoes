import { motion } from "motion/react";
import { ArrowRight, Terminal, CheckCircle2, Star, Sparkles, Code2 } from "lucide-react";
import { NexusLogoSymbol } from "./Logo";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#020617]"
    >
      {/* Visual Tech Backdrop: Isometric tech mesh, gradient radial lights */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] opacity-70" />
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-[#1d4ed8]/10 rounded-full blur-[90px] opacity-40" />
        
        {/* Futuristic Dot Matrix/Grid lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: `24px 24px, 48px 48px, 48px 48px`
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side: Copy and buttons */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Animated Tech Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>EXCLUSIVIDADE EM TECNOLOGIA SOB MEDIDA</span>
          </motion.div>

          {/* Headline strong */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
          >
            Transformamos <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-600 to-indigo-400 antialiased">
              ideias em soluções
            </span>{" "}
            digitais.
          </motion.h1>

          {/* Subheadline description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed mb-10"
          >
            Sistemas web customizados, aplicativos para celular intuitivos, automações inteligentes de fluxos e painéis de dados projetados exclusivamente para o seu negócio.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-budget-btn"
              onClick={() => onScrollToSection("contato")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-98 cursor-pointer border border-blue-500/40"
            >
              Solicitar Orçamento
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-portfolio-btn"
              onClick={() => onScrollToSection("portfolio")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all cursor-pointer active:scale-98"
            >
              Ver Projetos
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center gap-8 text-xs text-slate-400 font-mono border-t border-white/5 pt-8 w-full"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>SISTEMAS 100% EXCLUSIVOS</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500/20" />
              <span>GARANTIA DE FUNCIONAMENTO SEM FALHAS</span>
            </div>
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-blue-400" />
              <span>SUPORTE DIRETO SEM ROBÔS</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Visual mock server console and interactive visual elements */}
        <div className="lg:col-span-5 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-md relative"
          >
            {/* Ambient behind neon cards */}
            <div className="absolute inset-0 bg-blue-600/10 rounded-3xl blur-2xl -z-10" />

            {/* Glowing Border Interactive Box */}
            <div className="glow-effect bg-slate-950/80 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-md">
              
              {/* Dashboard Title Bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <NexusLogoSymbol size={22} className="opacity-90 leading-none shrink-0" />
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">Como trabalhamos na Nexus</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Suporte Ativo
                </div>
              </div>

              {/* Steps and Results list */}
              <div className="space-y-4 text-left">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</div>
                    <div>
                      <p className="text-xs font-bold text-white">Foco na Experiência do Usuário</p>
                      <p className="text-[10px] text-slate-400 leading-normal">Desenhamos telas modernas e simples para que seus clientes e equipe usem sem dificuldades.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</div>
                    <div>
                      <p className="text-xs font-bold text-white">Desenvolvimento Exclusivo</p>
                      <p className="text-[10px] text-slate-400 leading-normal">Seu sistema é programado do zero, exatamente para atender as necessidades e processos do seu negócio.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</div>
                    <div>
                      <p className="text-xs font-bold text-white">Atendimento Humano Direto</p>
                      <p className="text-[10px] text-slate-400 leading-normal">Fale diretamente com os responsáveis pela sua tecnologia via WhatsApp ou reuniões, sem passar por robôs.</p>
                    </div>
                  </div>
                </div>
                
                {/* Visual Graph Mock in Dashboard Box */}
                <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 my-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-300 font-bold text-[10px]">Previsão de Impacto no seu Negócio</span>
                    <span className="text-emerald-400 text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded-full font-bold">+ Economia de Tempo</span>
                  </div>
                  <div className="h-14 flex items-end gap-1.5 pt-4 border-b border-white/5">
                    <div className="bg-blue-600/20 w-full h-[25%] rounded-t-sm" />
                    <div className="bg-blue-600/30 w-full h-[40%] rounded-t-sm" />
                    <div className="bg-blue-600/45 w-full h-[35%] rounded-t-sm" />
                    <div className="bg-blue-600/60 w-full h-[65%] rounded-t-sm" />
                    <div className="bg-gradient-to-t from-blue-700 to-blue-500 w-full h-[90%] rounded-t-sm animate-pulse relative">
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-400" />
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1 mt-2 font-medium">
                  ✨ Soluções definitivas para valorizar a sua marca.
                </div>
              </div>
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
}
