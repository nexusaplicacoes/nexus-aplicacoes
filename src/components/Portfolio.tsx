import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Sparkles, Smartphone, Globe, BarChart2, Heart, Activity, Play, Pause, RefreshCw, AlertCircle, TrendingUp, Check, Plus, DollarSign } from "lucide-react";
import { Project } from "../types";
import { PROJECTS_DATA } from "../data";

// STATEFUL SIMULATOR 1: FitPulse iOS Workout Tracker
function SimulatedPhone() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [calories, setCalories] = useState(384);
  const [heartRate, setHeartRate] = useState(132);
  const [time, setTime] = useState(1820); // 30:20

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCalories((c) => c + (Math.random() > 0.65 ? 1 : 0));
      setHeartRate((h) => {
        const diff = Math.floor(Math.random() * 5) - 2;
        const next = h + diff;
        return next > 145 ? 140 : next < 120 ? 124 : next;
      });
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="relative w-[180px] h-[320px] rounded-[32px] border-4 border-slate-700 bg-slate-950 shadow-2xl p-2.5 mx-auto overflow-hidden flex flex-col justify-between text-left font-sans select-none">
      {/* Notch */}
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-slate-900 flex items-center justify-center z-20">
        <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#2563EB]/10 via-transparent to-slate-950/90 pointer-events-none" />

      {/* Screen Container */}
      <div className="flex-1 flex flex-col pt-3 pb-1 justify-between z-10 relative">
        {/* Header */}
        <div className="flex justify-between items-center px-1">
          <span className="text-[8px] font-black tracking-tight text-blue-400">FITPULSE INC.</span>
          <div className="flex items-center gap-1 bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded-full">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[5px] font-mono text-emerald-400 uppercase font-black">ATIVO</span>
          </div>
        </div>

        {/* Circular Progress Ring */}
        <div className="my-1 text-center relative flex flex-col items-center py-1">
          <svg className="w-16 h-16 -rotate-90">
            <circle cx="32" cy="32" r="26" className="stroke-slate-800 fill-none" strokeWidth="3" />
            <motion.circle
              cx="32"
              cy="32"
              r="26"
              className="stroke-blue-500 fill-none"
              strokeWidth="3"
              strokeDasharray={162}
              animate={{ strokeDashoffset: 162 - (162 * Math.min(calories % 100, 99)) / 100 }}
              transition={{ type: "spring", stiffness: 100 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] font-black text-white leading-none">{formatTime(time)}</span>
            <span className="text-[5px] text-slate-400 uppercase tracking-wider mt-0.5">TREINO</span>
          </div>
        </div>

        {/* Local metrics readouts */}
        <div className="grid grid-cols-2 gap-1.5 my-1">
          <div className="bg-slate-900 border border-white/5 rounded-lg p-1.5">
            <span className="text-[6px] font-mono text-slate-500 block leading-none">QUEIMA</span>
            <span className="text-[10px] font-black text-white block mt-0.5">{calories} <span className="text-[5px] font-normal text-slate-400">kcal</span></span>
          </div>
          <div className="bg-slate-900 border border-white/5 rounded-lg p-1.5 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[6px] font-mono text-slate-500 leading-none">PULSO</span>
              <Heart className={`w-1.5 h-1.5 text-rose-500 ${isPlaying ? "animate-pulse" : ""}`} />
            </div>
            <span className="text-[10px] font-black text-white block mt-0.5">{heartRate} <span className="text-[5px] font-normal text-slate-400">bpm</span></span>
          </div>
        </div>

        {/* Live track card */}
        <div className="bg-slate-900 border border-white/5 rounded-lg p-1.5 flex items-center justify-between">
          <div className="flex items-center gap-1 min-w-0">
            <span className="text-xs shrink-0">🏃</span>
            <div className="min-w-0">
              <div className="text-[7px] font-extrabold text-white leading-tight truncate">Cárdio Progressivo</div>
              <div className="text-[5px] text-slate-400 leading-none mt-0.5">Zona 4 • Aeróbico</div>
            </div>
          </div>
          <span className="text-[5px] text-blue-400 font-mono font-bold leading-none">9.5 km/h</span>
        </div>

        {/* Micro Interaction panel */}
        <div className="mt-1.5 pt-1.5 border-t border-white/5 flex justify-between items-center">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-[6px] cursor-pointer"
          >
            {isPlaying ? <Pause className="w-1.5 h-1.5" /> : <Play className="w-1.5 h-1.5" />}
            {isPlaying ? "PAUSAR" : "RECURAR"}
          </button>
          <button
            onClick={() => {
              setCalories(384);
              setTime(1820);
            }}
            className="p-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
            title="Resetar"
          >
            <RefreshCw className="w-1.5 h-1.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// STATEFUL SIMULATOR 2: GastroGest Kitchen Screen Ticketing
function SimulatedKitchenDashboard() {
  const [orders, setOrders] = useState([
    { id: 1, table: "Mesa 04", item: "Filé Mignon c/ Fritas", time: "5m", status: "preparando" },
    { id: 2, table: "Mesa 12", item: "Risoto de Camarão", time: "2m", status: "unidade" },
    { id: 3, table: "Mesa 07", item: "Burger Gourmet + Shake", time: "Novo", status: "novo" }
  ]);
  const [totalSales, setTotalSales] = useState(24);

  useEffect(() => {
    const timer = setInterval(() => {
      const tables = ["Mesa 03", "Mesa 15", "Mesa 09", "Mesa 22", "Mesa 01"];
      const dishes = ["Pizza Quattro Formaggi", "Tagliatelle al Tartufo", "Limonada Suíça", "Petit Gâteau"];
      const randomTable = tables[Math.floor(Math.random() * tables.length)];
      const randomDish = dishes[Math.floor(Math.random() * dishes.length)];
      
      setOrders((prev) => [
        { id: Date.now(), table: randomTable, item: randomDish, time: "Novo", status: "novo" },
        ...prev.slice(0, 2)
      ]);
      setTotalSales((s) => s + 1);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleCompleteOrder = (id: number) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <div className="w-full h-[180px] rounded-xl border border-slate-800 bg-slate-950 p-2.5 shadow-2xl overflow-hidden flex flex-col justify-between text-left font-sans select-none">
      {/* Header bar */}
      <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
        <span className="text-[8px] font-black text-indigo-400 tracking-wider flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
          KITCHEN SCREEN • GASTROGEST
        </span>
        <span className="text-[7px] font-mono text-slate-500">Fluxo: {totalSales} ped</span>
      </div>

      {/* Split pane */}
      <div className="flex-1 grid grid-cols-12 gap-2 pt-2 overflow-hidden">
        {/* Wait time and stats */}
        <div className="col-span-4 border-r border-white/5 pr-2 flex flex-col justify-between py-1">
          <div>
            <span className="text-[5px] font-mono text-slate-500 block uppercase font-bold leading-none">ESPERA EM FILA</span>
            <span className="text-[10px] font-black text-white block mt-0.5">14.5m</span>
          </div>
          <div className="bg-indigo-950/20 border border-indigo-500/10 px-1.5 py-1 rounded-lg">
            <span className="text-[5px] font-mono text-indigo-400 block leading-none font-bold uppercase">GIRO DE MESAS</span>
            <span className="text-xs font-black text-indigo-400 mt-1 block">+38%</span>
          </div>
        </div>

        {/* Live order listings */}
        <div className="col-span-8 flex flex-col gap-1 overflow-y-auto no-scrollbar">
          <div className="space-y-1">
            <AnimatePresence initial={false}>
              {orders.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-slate-900 border border-white/5 rounded-lg p-1.5 flex justify-between items-center hover:border-indigo-500/25 transition-all text-[7px]"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-white leading-none">{order.table}</span>
                      {order.status === "novo" && (
                        <span className="text-[4px] bg-emerald-500 text-white font-mono font-bold px-1 py-px rounded shrink-0 animate-pulse">NOVO</span>
                      )}
                    </div>
                    <p className="text-slate-400 truncate max-w-[95px] mt-0.5 leading-none leading-tight font-medium">{order.item}</p>
                  </div>
                  <button
                    onClick={() => handleCompleteOrder(order.id)}
                    className="p-1 rounded bg-[#020617] border border-indigo-500/20 hover:bg-emerald-600 hover:text-white text-indigo-400 cursor-pointer font-extrabold uppercase shrink-0 active:scale-95 transition-all"
                  >
                    Pronto
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// STATEFUL SIMULATOR 3: Altum Finance Multi-currency ledger
function SimulatedBrowserLedger() {
  const [balance, setBalance] = useState(142504.25);
  const [lastAction, setLastAction] = useState<"up" | "down" | "none">("none");
  const [transactions, setTransactions] = useState([
    { id: 1, name: "Pix Recebido - Loja SP", amount: "+R$ 4.250,00", type: "in", time: "agora" },
    { id: 2, name: "Fatura Liquidada #92", amount: "+R$ 1.840,00", type: "in", time: "2 min atrás" },
    { id: 3, name: "Pagamento Servidor", amount: "-R$ 310,50", type: "out", time: "10 min atrás" }
  ]);

  const handleAction = (amount: number, label: string) => {
    setBalance((b) => b + amount);
    setLastAction(amount >= 0 ? "up" : "down");
    
    const formattedAmount = `${amount >= 0 ? "+" : "-"}R$ ${Math.abs(amount).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
    setTransactions((prev) => [
      { id: Date.now(), name: label, amount: formattedAmount, type: amount >= 0 ? "in" : "out", time: "agora" },
      ...prev.slice(0, 2)
    ]);

    setTimeout(() => {
      setLastAction("none");
    }, 1200);
  };

  const getIndicatorClass = () => {
    if (lastAction === "up") return "text-emerald-400 font-extrabold scale-102";
    if (lastAction === "down") return "text-rose-400 font-extrabold scale-102";
    return "text-white";
  };

  return (
    <div className="w-full h-[180px] rounded-xl border border-slate-800 bg-slate-950 p-2.5 shadow-2xl overflow-hidden flex flex-col justify-between text-left font-sans select-none">
      {/* Tab bar header */}
      <div className="flex items-center justify-between bg-[#0f172a] rounded-lg px-2 py-1 border border-white/5 mb-1.5 z-10">
        <div className="flex gap-1 items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <div className="h-3 w-28 bg-slate-900 rounded border border-white/5 ml-1.5 flex items-center px-1">
            <span className="text-[5px] text-slate-500 font-mono tracking-tight text-ellipsis truncate leading-none">altum.finance/portal</span>
          </div>
        </div>
        <span className="text-[5px] font-mono text-slate-500 uppercase tracking-widest font-black flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-teal-400 animate-pulse" />
          Sincronizado
        </span>
      </div>

      {/* Dashboard container */}
      <div className="flex-1 grid grid-cols-12 gap-2 overflow-hidden items-stretch">
        <div className="col-span-6 bg-[#0f172a] rounded-lg p-2 border border-white/5 flex flex-col justify-between hover:border-teal-500/20 transition-all">
          <div>
            <span className="font-mono text-[5px] text-slate-400 uppercase tracking-wider block">Balanço do Dia</span>
            <span className={`font-black text-[10px] block mt-1 transition-all duration-300 tracking-tight leading-none ${getIndicatorClass()}`}>
              {balance.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </span>
          </div>

          <div className="space-y-1 mt-1">
            <span className="text-[5px] font-mono text-slate-500 uppercase block tracking-wide">Testar Evento API</span>
            <div className="flex gap-1">
              <button
                onClick={() => handleAction(1200, "Pix Recebido - Webhook")}
                className="flex-1 py-1 rounded bg-[#020617] border border-emerald-500/20 hover:bg-emerald-500/5 hover:border-emerald-500/40 text-emerald-400 cursor-pointer font-bold leading-none text-[5px] active:scale-95 transition-all"
              >
                + R$1.2k
              </button>
              <button
                onClick={() => handleAction(-490, "Fatura AWS Cloud Run")}
                className="flex-1 py-1 rounded bg-[#020617] border border-red-500/20 hover:bg-red-500/5 hover:border-red-500/40 text-[#EF4444] cursor-pointer font-bold leading-none text-[5px] active:scale-95 transition-all"
              >
                - R$490
              </button>
            </div>
          </div>
        </div>

        {/* Streaming entries log */}
        <div className="col-span-6 bg-[#0f172a] rounded-lg p-2 border border-white/5 flex flex-col justify-between overflow-hidden hover:border-teal-500/20 transition-all text-[6px]">
          <div>
            <span className="font-mono text-slate-400 uppercase tracking-wide block font-semibold mb-1 leading-none">Extrato Live API</span>
            <div className="space-y-1">
              <AnimatePresence initial={false}>
                {transactions.map((t) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex justify-between items-center border-b border-white/5 pb-1"
                  >
                    <div className="overflow-hidden">
                      <span className="text-slate-200 font-extrabold block truncate max-w-[62px] leading-tight">{t.name}</span>
                      <span className="text-[4px] text-slate-500 leading-none">{t.time}</span>
                    </div>
                    <span className={`font-mono font-bold leading-none shrink-0 ${t.type === "in" ? "text-emerald-400" : "text-rose-400"}`}>
                      {t.amount}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// STATEFUL SIMULATOR 4: CortexBI Business analytics charts
function SimulatedBiDashboard() {
  const [activeTab, setActiveTab] = useState<"sales" | "stock" | "team">("sales");
  const [salesData, setSalesData] = useState([
    { label: "Seg", val: 56 },
    { label: "Ter", val: 78 },
    { label: "Qua", val: 45 },
    { label: "Qui", val: 89 },
    { label: "Sex", val: 120 }
  ]);

  const handleUpdate = () => {
    setSalesData((prev) =>
      prev.map((item) => ({
        ...item,
        val: Math.floor(Math.random() * 80) + 40
      }))
    );
  };

  const getMaxVal = () => Math.max(...salesData.map((d) => d.val));

  return (
    <div className="w-full h-[180px] rounded-xl border border-slate-800 bg-slate-950 p-2.5 shadow-2xl overflow-hidden flex flex-col justify-between text-left font-sans select-none hover:border-violet-500/20 transition-all">
      {/* Header bar controls */}
      <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
        <span className="text-[8px] font-black text-violet-400 uppercase tracking-widest flex items-center gap-1 font-mono">
          <Activity className="w-2.5 h-2.5 text-violet-400 animate-pulse shrink-0" />
          CORTEXBI DASHBOARD
        </span>
        <button
          onClick={handleUpdate}
          className="flex items-center gap-1 px-1 py-0.5 rounded border border-white/10 hover:border-violet-500/30 text-[5px] font-mono text-slate-400 hover:text-white cursor-pointer active:scale-95 transition-all leading-none"
        >
          <RefreshCw className="w-1.5 h-1.5 shrink-0" />
          ALEATÓRIO
        </button>
      </div>

      {/* Main container split */}
      <div className="flex-1 grid grid-cols-12 gap-2 pt-2 overflow-hidden items-stretch">
        {/* Navigation row */}
        <div className="col-span-3 border-r border-white/5 pr-1 flex flex-col gap-1 py-0.5 text-[5px] font-mono justify-between items-stretch">
          <button
            onClick={() => setActiveTab("sales")}
            className={`py-1 px-1.5 rounded transition-all text-left truncate leading-none active:scale-95 w-full ${activeTab === "sales" ? "bg-violet-600 font-extrabold text-white shadow-sm" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
          >
            Faturamento
          </button>
          <button
            onClick={() => setActiveTab("stock")}
            className={`py-1 px-1.5 rounded transition-all text-left truncate leading-none active:scale-95 w-full ${activeTab === "stock" ? "bg-violet-600 font-extrabold text-white shadow-sm" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
          >
            Estoque Alerta
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`py-1 px-1.5 rounded transition-all text-left truncate leading-none active:scale-95 w-full ${activeTab === "team" ? "bg-violet-600 font-extrabold text-white shadow-sm" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
          >
            Metas Equipe
          </button>
        </div>

        {/* Screen representation renderers */}
        <div className="col-span-9 flex flex-col justify-between py-0.5 pl-1 overflow-hidden">
          {activeTab === "sales" && (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center text-[6px] font-mono">
                <span className="text-slate-400">FECHAMENTO SEMANAL</span>
                <span className="text-emerald-400 font-black">+32.4%</span>
              </div>
              
              {/* Actual interactive bars diagram drawing itself with framer motion layout transitions */}
              <div className="h-[48px] flex items-end gap-1.5 border-b border-white/5 mt-1 overflow-hidden">
                {salesData.map((d, idx) => {
                  const percentage = (d.val / getMaxVal()) * 100;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end select-none">
                      <motion.div
                        className="bg-gradient-to-t from-violet-700 to-indigo-500 w-full rounded-t"
                        style={{ height: `${percentage}%` }}
                        layout
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                      <span className="text-[5px] text-slate-500 font-mono block mt-1 leading-none">{d.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "stock" && (
            <div className="flex-1 flex flex-col justify-between text-[5px]">
              <span className="font-mono text-slate-400 leading-none">MONITOR DA CADEIA DE INSUMOS</span>
              <div className="space-y-1.5 py-1 text-[5px]">
                <div>
                  <div className="flex justify-between items-center mb-0.5 leading-none font-medium">
                    <span className="text-slate-300 truncate">INSUMOS NATURAIS FRUTA</span>
                    <span className="text-yellow-400 font-mono font-bold">12% CRÍTICO</span>
                  </div>
                  <div className="h-1 bg-slate-900 border border-white/5 rounded-full overflow-hidden">
                    <div className="w-[12%] h-full bg-yellow-400" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-0.5 leading-none font-medium">
                    <span className="text-slate-300 truncate">EMBALAGENS GOURMET PET</span>
                    <span className="text-emerald-400 font-mono font-bold">88% NORMAL</span>
                  </div>
                  <div className="h-1 bg-slate-900 border border-white/5 rounded-full overflow-hidden">
                    <div className="w-[88%] h-full bg-emerald-500" />
                  </div>
                </div>
              </div>
              <span className="text-[4.5px] font-mono text-slate-500 leading-tight">✦ Disparos automatizados de WhatsApp configurados</span>
            </div>
          )}

          {activeTab === "team" && (
            <div className="flex-1 flex flex-col justify-between">
              <span className="text-[5px] font-mono text-slate-400 leading-none">TIME COMERCIAL ATIVO</span>
              <div className="space-y-1 py-1 font-mono text-[5px]">
                <div className="flex justify-between items-center border-b border-white/5 pb-1">
                  <span className="text-slate-300">Renata Albuquerque (SP)</span>
                  <span className="text-emerald-400 font-extrabold">142% METAS</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-1">
                  <span className="text-slate-300">Matheus Lemos (RJ)</span>
                  <span className="text-emerald-400 font-extrabold">110% METAS</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Amanda Silva (MG)</span>
                  <span className="text-yellow-400 font-extrabold">94% METAS</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const renderDeviceMockup = (project: Project) => {
    if (project.id === "academia") {
      return <SimulatedPhone />;
    }
    if (project.id === "restaurante") {
      return <SimulatedKitchenDashboard />;
    }
    if (project.id === "financeira") {
      return <SimulatedBrowserLedger />;
    }
    if (project.id === "empresarial") {
      return <SimulatedBiDashboard />;
    }
    return null;
  };

  const getThemeClass = (color: string) => {
    switch (color) {
      case "blue":
        return "border-blue-500/20 hover:border-blue-500/40 focus:ring-blue-500";
      case "indigo":
        return "border-indigo-500/20 hover:border-indigo-500/40 focus:ring-indigo-500";
      case "teal":
        return "border-teal-500/20 hover:border-teal-500/40 focus:ring-teal-500";
      case "violet":
        return "border-violet-500/20 hover:border-violet-500/40 focus:ring-violet-500";
      case "sky":
        return "border-sky-500/20 hover:border-sky-500/40 focus:ring-sky-500";
      default:
        return "border-blue-500/10 hover:border-blue-500/30";
    }
  };

  return (
    <section id="portfolio" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>TECNOLOGIA EM AÇÃO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Modelos de soluções para inspirar seu projeto
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl">
            Veja abaixo protótipos e modelos de sistemas e aplicativos que podemos projetar para o seu negócio automatizar processos e reter clientes.
          </p>
        </div>

        {/* Project List / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {PROJECTS_DATA.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`group bg-[#0f172a]/30 rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between text-left relative overflow-hidden ${getThemeClass(
                  project.primaryColor
                )}`}
              >
                {/* Visual Glass background decoration */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Category badgex */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-blue-400 uppercase">
                      {project.category}
                    </span>
                    <div className="p-1.5 rounded-lg bg-white/5 border border-white/5 select-none text-[8px] text-slate-400">
                      {project.technologies[0]} • {project.technologies[1]}
                    </div>
                  </div>

                  {/* Device Rendering */}
                  <div className="bg-[#020617] rounded-xl p-4 mb-6 border border-white/5 group-hover:border-white/10 transition-colors flex items-center justify-center min-h-[190px]">
                    {renderDeviceMockup(project)}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
