import React from "react";
import { motion } from "motion/react";
import { Globe, Smartphone, Sparkles, BarChart3, Zap, Cpu } from "lucide-react";
import { Service } from "../types";
import { SERVICES_DATA } from "../data";

// Type-safe Icon Map to load lucide components safely with no dynamic runtime bundling errors
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe: Globe,
  Smartphone: Smartphone,
  Sparkles: Sparkles,
  BarChart3: BarChart3,
  Zap: Zap,
  Cpu: Cpu
};

interface ServicesProps {
  onScrollToBudget: () => void;
}

export default function Services({ onScrollToBudget }: ServicesProps) {
  return (
    <section id="servicos" className="py-24 relative bg-[#020617]">
      {/* Decorative gradient overlay */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>NOSSAS ESPECIALIDADES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6">
            Soluções completas sob demanda para acelerar seu faturamento
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Conectamos design refinado, facilidade de uso e alta segurança para criar sistemas duradouros que ajudam a sua empresa a crescer.
          </p>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-[#0f172a]/20 border border-white/5 rounded-2xl p-8 hover:border-blue-500/20 hover:bg-[#0f172a]/40 transition-all duration-300 text-left flex flex-col justify-between"
              >
                {/* Visual Glow Aura behind card */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/0 via-blue-600/0 to-blue-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:border-primary-500 transition-all duration-300 shadow-md">
                    <IconComponent className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <hr className="border-white/5 my-4" />

                  {/* Feature lists */}
                  <ul className="space-y-2 mt-2">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
