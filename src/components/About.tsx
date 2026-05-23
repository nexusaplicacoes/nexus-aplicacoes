import { motion } from "motion/react";
import { Laptop, Code, Award, Users, CheckCircle2 } from "lucide-react";

export default function About() {
  const stats = [
    { value: "Exclusivo", label: "Código e Design Próprios", desc: "Criamos tudo do zero e sob medida para sua marca, sem usar modelos prontos ou genéricos." },
    { value: "Humano", label: "Suporte Sem Robôs", desc: "Você fala diretamente por WhatsApp com quem projeta seu sistema, sem atendentes virtuais ou filas." },
    { value: "Focado", label: "Foco no seu Crescimento", desc: "Dedicamos exclusividade para alinhar cada detalhe da tecnologia à rotina e metas de sua empresa." },
    { value: "Garantia", label: "Garantia de 12 Meses", desc: "Oferecemos proteção completa e suporte permanente para garantir total estabilidade para o seu negócio." }
  ];

  return (
    <section id="sobre" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background abstract overlay details */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20 text-left">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold mb-4">
              <Users className="w-3.5 h-3.5" />
              <span>QUEM SOMOS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              A tecnologia certa que sua empresa precisa para crescer e vender mais na internet.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pl-6 text-slate-300 space-y-6 text-base sm:text-lg leading-relaxed">
            <p>
              A <strong className="text-white font-semibold">Nexus Aplicações</strong> nasceu com o propósito de aproximar a alta tecnologia das empresas brasileiras de forma simples. Não criamos apenas sistemas; projetamos soluções de excelente visual, velozes e seguras para simplificar sua rotina e valorizar a sua marca.
            </p>
            <p>
              Somos especialistas em criar sistemas bonitos, rápidos e fáceis de usar. Nosso time trabalha de perto com você, tirando suas dúvidas de forma humana e descomplicada para que você entenda cada etapa do seu projeto.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm font-medium text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                <span>Sistemas modernos e fáceis de atualizar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                <span>Garantia completa de 12 meses inclusa</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                <span>Entrega rápida, segura e testada</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                <span>Acompanhamento transparente passo a passo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0f172a]/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-between items-start text-left hover:border-blue-500/20 transition-all group duration-300"
            >
              <div>
                <span className="text-4xl sm:text-5xl font-black tracking-tight text-white bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-blue-600 transition-all duration-300">
                  {stat.value}
                </span>
                <h3 className="text-sm font-bold text-slate-200 mt-3 mb-1">
                  {stat.label}
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mt-2 border-t border-white/5 pt-3 w-full">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
