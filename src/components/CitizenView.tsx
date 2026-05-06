import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  MapPin, 
  CheckCircle2, 
  Wallet, 
  Zap, 
  AlertTriangle,
  Smartphone,
  Navigation as NavIcon,
  ShieldCheck,
  TrendingUp,
  Award
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function CitizenView() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep((s) => (s + 1) % 4);
    }, 1500);
  };

  const steps = [
    {
      title: "Detectar Problema",
      description: "Identificamos uma anomalia urbana próxima a você.",
      icon: <AlertTriangle className="w-8 h-8 text-amber-500" />,
      action: "Abrir Câmera",
      highlight: "Zona: Centro Histórico"
    },
    {
      title: "Capturar Evidência",
      description: "IA de borda validando localização e integridade da imagem.",
      icon: <Camera className="w-8 h-8 text-blue-500" />,
      action: "Validar com IA",
      highlight: "Geofencing OK"
    },
    {
      title: "Processamento",
      description: "Verificando unicidade e comparando com histórico da zona.",
      icon: <Zap className="w-8 h-8 text-purple-500 animate-pulse" />,
      action: "Concluir",
      highlight: "Score: 0.98"
    },
    {
      title: "Recompensa",
      description: "Créditos Civis (CVS) depositados. Disponível para resgate.",
      icon: <Award className="w-8 h-8 text-emerald-500" />,
      action: "Ver Carteira",
      highlight: "+R$ 1,50 (CVS)"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-50 min-h-[600px] rounded-3xl border-8 border-gray-900 shadow-2xl overflow-hidden max-w-[320px] mx-auto relative">
      {/* Phone Header */}
      <div className="absolute top-0 w-24 h-6 bg-gray-900 rounded-b-xl z-20"></div>
      
      <div className="w-full flex justify-between items-center mb-8 px-2 mt-4 text-xs font-bold text-gray-400">
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-4 h-2 bg-gray-300 rounded-full"></div>
          <div className="w-4 h-2 bg-emerald-400 rounded-full"></div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.05, y: -10 }}
          className="flex flex-col items-center text-center space-y-6 flex-1"
        >
          <div className="p-6 bg-white rounded-full shadow-lg border border-gray-100">
            {steps[step].icon}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">{steps[step].title}</h3>
            <p className="text-sm text-gray-500 px-4 leading-relaxed">
              {steps[step].description}
            </p>
          </div>

          <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-[10px] font-mono font-bold text-gray-600 tracking-wider uppercase">
            {steps[step].highlight}
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={handleNext}
        disabled={loading}
        className={cn(
          "w-full py-4 mt-8 rounded-2xl font-bold transition-all flex items-center justify-center gap-2",
          loading 
            ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
            : "bg-gray-900 text-white active:scale-95 shadow-lg"
        )}
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
        ) : (
          <>
            {steps[step].action}
            <NavIcon className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Navigation Bar */}
      <div className="w-full flex justify-around items-center pt-6 mt-6 border-t border-gray-100">
        <MapPin className="w-5 h-5 text-gray-400" />
        <Zap className="w-5 h-5 text-gray-900" />
        <Wallet className="w-5 h-5 text-gray-400" />
      </div>

      <div className="w-16 h-1 bg-gray-200 rounded-full mt-4"></div>
    </div>
  );
}
