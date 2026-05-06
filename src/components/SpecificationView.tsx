import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Database, 
  Cpu, 
  CheckCircle2, 
  Lock, 
  FileText,
  BarChart4
} from 'lucide-react';

export default function SpecificationOverview() {
  const pillars = [
    {
      title: "LGPD By Design",
      desc: "Minimização de dados com borramento automático de rostos e placas na borda (Edge).",
      icon: <Shield className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Arquitetura Híbrida",
      desc: "PostGIS + TimescaleDB para processamento geoespacial massivo com soberania de dados.",
      icon: <Database className="w-6 h-6 text-purple-500" />
    },
    {
      title: "IA Preditiva",
      desc: "Modelos YOLOv10 para detecção multiobjetual de infraestrutura urbana em tempo real.",
      icon: <Cpu className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Prova de Evidência",
      desc: "Protocolo de consenso que valida integridade, tempo e espaço do reporte físico.",
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" />
    }
  ];

  const metrics = [
    { label: "Precisão da IA", val: ">94%", color: "bg-emerald-500" },
    { label: "ROI Governo", val: "15%", color: "bg-blue-500" },
    { label: "User Cost/Year", val: "R$ 1,20", color: "bg-purple-500" },
    { label: "Escalabilidade", val: "10M+", color: "bg-amber-500" }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Framework Institucional e Técnico</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          O sistema Civis foi projetado para ser resiliente, privado e financeiramente sustentável 
          sob as normas da LGPD e as necessidades de megacidades.
        </p>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-2 gap-6">
        {pillars.map((p, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex gap-4"
          >
            <div className="flex-shrink-0">{p.icon}</div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900">{p.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Metrics */}
      <div className="bg-gray-900 rounded-[2.5rem] p-10 flex justify-around items-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <BarChart4 className="w-32 h-32" />
        </div>
        {metrics.map((m, i) => (
          <div key={i} className="text-center space-y-2 relative z-10">
            <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400">{m.label}</p>
            <p className="text-3xl font-bold tracking-tighter">{m.val}</p>
            <div className={`h-1 w-8 mx-auto rounded-full ${m.color}`}></div>
          </div>
        ))}
      </div>

      {/* Compliance Box */}
      <div className="p-8 border-2 border-dashed border-gray-200 rounded-3xl flex items-start gap-6 bg-gray-50/50">
        <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
          <Lock className="w-8 h-8 text-indigo-600" />
        </div>
        <div className="space-y-2">
          <h4 className="text-lg font-bold text-gray-900">Segurança de Nível Estatal</h4>
          <p className="text-sm text-gray-500 leading-relaxed">
            Utilizamos assinatura digital mTLS e hardware modules (HSM) para garantir que 
            nenhuma transação financeira ou alteração de reputação ocorra sem autenticação 
            criptográfica inviolável.
          </p>
          <div className="pt-2 flex gap-4">
            <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-600"><FileText className="w-3 h-3" /> EAL4+ COMPLIANT</span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-600"><Shield className="w-3 h-3" /> SOC2 TYPE II</span>
          </div>
        </div>
      </div>
    </div>
  );
}
