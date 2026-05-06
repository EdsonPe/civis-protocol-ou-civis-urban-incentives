import React from 'react';
import { motion } from 'motion/react';
import { 
  Code2, 
  Webhook, 
  Terminal, 
  Cpu, 
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function IntegrationView() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6 space-y-12 bg-white">
      <div className="space-y-4">
        <h2 className="text-4xl font-black tracking-tighter uppercase">Civis Integration Hub</h2>
        <p className="text-slate-500 text-lg max-w-2xl">
          Construa sobre a infraestrutura urbana do Civis. Transforme qualquer aplicativo em um 
          nó de coleta e recompensa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* API Docs Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-[2rem] p-8 text-white font-mono text-sm overflow-hidden relative">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-400">civis-sdk-integration.ts</span>
            </div>
            <pre className="text-indigo-300">
{`// Initialize Civis Client
const civis = new CivisClient({
  apiKey: process.env.CIVIS_KEY,
  environment: 'production'
});

// Report validated event
const result = await civis.reportEvent({
  type: 'lighting',
  latitude: -23.5505,
  longitude: -46.6333,
  evidenceHash: 'sha256:8f3c...'
});`}
            </pre>
            <div className="absolute bottom-4 right-8 opacity-20">
              <Code2 className="w-24 h-24" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <IntegrationMethod 
              icon={<Zap className="w-5 h-5" />} 
              title="Webhooks" 
              desc="Receba notificações de validação de eventos em tempo real." 
            />
            <IntegrationMethod 
              icon={<ShieldCheck className="w-5 h-5" />} 
              title="Identity Bridge" 
              desc="Autenticação baseada em Gov.br via OIDC." 
            />
          </div>
        </div>

        {/* Requirements & Stats */}
        <div className="space-y-6">
          <div className="bg-indigo-50 rounded-[2rem] p-8 space-y-4 border border-indigo-100">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2 text-lg">
              <Layers className="w-5 h-5" /> Ecossistema
            </h3>
            <ul className="space-y-3 text-sm text-indigo-700 font-medium">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                Infraestrutura Open API 3.1
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                SDKs: TypeScript, Go, Kotlin
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                Rate: 10k req/s per partner
              </li>
            </ul>
            <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              Gerar AppKey <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="p-8 border-2 border-slate-100 rounded-[2rem] bg-white">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Service Health</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black tracking-tighter">99.98%</span>
              <span className="text-xs font-bold text-emerald-500 uppercase">Uptime</span>
            </div>
            <div className="mt-4 flex gap-1">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="h-4 flex-1 bg-emerald-400 rounded-full opacity-80" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IntegrationMethod({ icon, title, desc }: any) {
  return (
    <div className="p-6 border border-slate-100 rounded-[2rem] bg-slate-50 hover:bg-white hover:shadow-xl transition-all group">
      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-900 mb-4 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h4 className="font-bold text-slate-900">{title}</h4>
      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{desc}</p>
    </div>
  );
}
