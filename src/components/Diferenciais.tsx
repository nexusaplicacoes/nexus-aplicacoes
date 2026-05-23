import { motion } from "motion/react";
import { Zap, Palette, ShieldCheck, TrendingUp, Users, Award } from "lucide-react";
import { NexusLogoSymbol } from "./Logo";

export default function Diferenciais() {
  const differentials = [
    {
      title: "Carregamento Instantâneo",
      description: "Seu site ou sistema carrega em menos de 1 segundo, sem deixar seus clientes ou equipe esperando no celular ou computador.",
      icon: Zap,
      badge: "Sem Espera",
      color: "from-amber-500/10 to-orange-500/10 border-orange-500/20 text-orange-400"
    },
    {
      title: "Design Sob Medida",
      description: "Interfaces bonitas, modernas e feitas do seu jeito. Um visual exclusivo que ajuda a valorizar e destacar sua marca dos concorrentes.",
      icon: Palette,
      badge: "Visual Premium",
      color: "from-pink-500/10 to-rose-500/10 border-rose-500/20 text-rose-400"
    },
    {
      title: "Segurança e Proteção",
      description: "Protegemos os seus dados de faturamento, vendas e informações de clientes contra qualquer tipo de acesso não autorizado.",
      icon: ShieldCheck,
      badge: "Dados Seguros",
      color: "from-emerald-500/10 to-green-500/10 border-green-500/20 text-emerald-400"
    },
    {
      title: "Sistemas Sem Travamentos",
      description: "Construídos com tecnologia estável e moderna para que seu sistema continue rápido mesmo se milhares de pessoas acessarem ao mesmo tempo.",
      icon: TrendingUp,
      badge: "Sempre Online",
      color: "from-blue-500/10 to-indigo-500/10 border-indigo-500/20 text-blue-400"
    },
    {
      title: "Atendimento 100% Humano",
      description: "Você fala direto com quem idealizou e projetou a sua tecnologia por WhatsApp, em uma parceria próxima e sem robôs ou secretárias eletrônicas.",
      icon: Users,
      badge: "Suporte Direto",
      color: "from-sky-500/10 to-teal-500/10 border-teal-500/20 text-sky-400"
    }
  ];

  return (
    <section id="diferenciais" className="py-24 relative bg-[#020617]">
      {/* Visual glowing aura backdrop details */}
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>NOSSOS PILARES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6">
            Por que líderes de mercado escolhem a Nexus Aplicações?
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Muito além de entregar telas bonitas, nos comprometemos com o sucesso financeiro, técnico e operacional de longo prazo da sua empresa.
          </p>
        </div>

        {/* Bento Grid Styling */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
          
          {/* Main big differential card grid (Takes up 3 columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 bg-gradient-to-br from-[#0f172a]/60 to-[#020617] border border-white/10 p-8 rounded-3xl flex flex-col justify-between text-left relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-52 h-52 bg-blue-600/10 rounded-full blur-3xl" />
            
            {/* Ambient subtle logo watermark in the corner of bento card */}
            <div className="absolute -right-6 -top-6 opacity-[0.05] pointer-events-none rotate-[15deg] select-none z-0">
              <NexusLogoSymbol size={180} />
            </div>
            
            <div>
              <span className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono tracking-wider font-extrabold uppercase">
                MÁXIMA EXCLUSIVIDADE
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-4 select-none leading-snug">
                Construímos soluções personalizadas de verdade.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Ao contrário de agências convencionais que usam modelos prontos, repetitivos ou travados, na Nexus cada tela e função é planejada e programada do absoluto zero para atender a sua empresa. O sistema pertencerá inteiramente a você, garantindo que você tenha autonomia total do seu negócio, sem depender de plataformas de terceiros.
              </p>
            </div>

            <div className="border-t border-white/5 pt-6 flex flex-wrap items-center gap-6 mt-4">
              <div className="text-left">
                <span className="text-xl font-extrabold text-white block leading-none">100%</span>
                <span className="text-[9px] text-slate-400 font-mono tracking-wider">EXCLUSIVO PARA VOCÊ</span>
              </div>
              <div className="text-left border-l border-white/10 pl-6">
                <span className="text-xl font-extrabold text-blue-400 block leading-none">ZERO</span>
                <span className="text-[9px] text-slate-400 font-mono tracking-wider">TAXA MENSAL SURPRESA</span>
              </div>
            </div>
          </motion.div>

          {/* Standard differentials cards grid layout (Bento bricks) */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {differentials.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`bg-gradient-to-br ${item.color} border p-5 rounded-2xl flex flex-col justify-between text-left group hover:-translate-y-1 transition-all duration-300 relative`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 shadow-sm">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[8px] font-mono font-extrabold uppercase bg-white/5 border border-white/5 px-2 py-0.5 rounded-full text-slate-300">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
