/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Smartphone, 
  FileSpreadsheet, 
  ArrowRight,
  Github,
  Globe,
  Settings
} from 'lucide-react';
import CitizenView from '@/src/components/CitizenView.tsx';
import AdminView from '@/src/components/AdminView.tsx';
import SpecificationOverview from '@/src/components/SpecificationView.tsx';
import IntegrationView from '@/src/components/IntegrationView.tsx';
import { cn } from '@/src/lib/utils.ts';

type ViewMode = 'landing' | 'citizen' | 'admin' | 'spec' | 'integration';

export default function App() {
  const [view, setView] = useState<ViewMode>('landing');

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 italic-selection">
      {/* Global Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => setView('landing')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-black uppercase">Civis</span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <NavButton active={view === 'citizen'} onClick={() => setView('citizen')} label="App Cidadão" />
            <NavButton active={view === 'admin'} onClick={() => setView('admin')} label="Painel Gestão" />
            <NavButton active={view === 'spec'} onClick={() => setView('spec')} label="Arquitetura" />
            <NavButton active={view === 'integration'} onClick={() => setView('integration')} label="Civis Hub" />
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-slate-400" />
            </button>
            <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-black/10">
              Assinar Demo
            </button>
          </div>
        </div>
      </header>

      <main className="relative">
        <AnimatePresence mode="wait">
          {view === 'landing' && <LandingScreen key="landing" onExplore={(v) => setView(v)} />}
          {view === 'citizen' && (
            <motion.div 
              key="citizen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 bg-slate-50 min-h-[calc(100vh-73px)] flex items-center justify-center"
            >
              <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
                <div className="space-y-6">
                  <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">Interface do Cidadão</div>
                  <h2 className="text-5xl font-bold tracking-tight text-slate-900 leading-[0.95]">Incentivos reais na palma da mão.</h2>
                  <p className="text-lg text-slate-500 leading-relaxed max-w-md">
                    O aplicativo mobile utiliza modelos de IA locais para validar evidências urbanas 
                    antes mesmo do upload, garantindo privacidade e agilidade no processamento de recompensas.
                  </p>
                  <div className="space-y-4 pt-4 text-slate-900 font-medium">
                    <FeatureItem text="Identificação via Gov.br / Biometria" />
                    <FeatureItem text="Captura Georreferenciada Segura" />
                    <FeatureItem text="Redemption imediato em Bilhete Único" />
                  </div>
                </div>
                <CitizenView />
              </div>
            </motion.div>
          )}
          {view === 'admin' && (
            <motion.div 
              key="admin"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="min-h-[calc(100vh-73px)] bg-[#E4E3E0]"
            >
              <AdminView />
            </motion.div>
          )}
          {view === 'spec' && (
            <motion.div 
              key="spec"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="px-6"
            >
              <SpecificationOverview />
            </motion.div>
          )}
          {view === 'integration' && (
            <motion.div 
              key="integration"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <IntegrationView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 text-slate-400">
            <span className="text-xs uppercase font-bold tracking-widest">&copy; 2026 CIVIS PROTOCOL</span>
            <span className="text-slate-200">|</span>
            <span className="text-xs uppercase font-bold tracking-widest">LGPD/GDPR CERTIFIED</span>
          </div>
          <div className="flex gap-8">
            <FooterLink label="Privacidade" />
            <FooterLink label="Documentação" />
            <FooterLink label="Transparência" />
          </div>
          <div className="flex gap-4">
            <Github className="w-5 h-5 text-slate-300 hover:text-black cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavButton({ active, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "text-sm font-bold uppercase tracking-wider transition-all relative group",
        active ? "text-black" : "text-slate-400 hover:text-slate-600"
      )}
    >
      {label}
      {active && (
        <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-black" />
      )}
    </button>
  );
}

function LandingScreen({ onExplore }: { onExplore: (v: ViewMode) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-24 px-6 max-w-7xl mx-auto space-y-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-[120px] font-black leading-[0.8] tracking-tighter text-black uppercase animate-in slide-in-from-bottom duration-700">
            CIDADE <br /><span className="text-indigo-600 italic font-serif">INTELIGENTE</span> <br />POR DESIGN.
          </h1>
          <p className="text-xl text-slate-500 max-w-lg leading-relaxed">
            Uma plataforma de incentivos urbanos que transforma a participação coletiva em economia real, 
            usando IA de borda para garantir privacidade absoluta.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => onExplore('citizen')}
              className="group bg-indigo-600 text-white px-8 py-5 rounded-3xl font-bold flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200"
            >
              Explorar App
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onExplore('admin')}
              className="px-8 py-5 rounded-3xl border-2 border-slate-200 font-bold hover:bg-slate-50 transition-all"
            >
              Acesso Governo
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6 relative">
          <div className="space-y-6">
            <FeatureCard color="bg-blue-500" title="10M+" label="Escalabilidade" />
            <FeatureCard color="bg-emerald-500" title="94%" label="IA Precision" />
          </div>
          <div className="space-y-6 pt-12">
            <FeatureCard color="bg-amber-500" title="ROI 15%" label="Gov Efficiency" />
            <FeatureCard color="bg-indigo-500" title="mTLS" label="Security Level" />
          </div>
          {/* Decorative element */}
          <div className="absolute inset-0 bg-indigo-100/30 blur-[120px] -z-10 rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-y border-slate-100">
        <Benefit 
          icon={<Smartphone className="w-8 h-8 text-indigo-600" />} 
          title="Mobile-First" 
          desc="Interface minimalista desenhada para acessibilidade universal e captura rápida de evidências."
        />
        <Benefit 
          icon={<Building2 className="w-8 h-8 text-indigo-600" />} 
          title="Gestão Pública" 
          desc="Dashboard analítico com geoprocessamento em tempo real para tomada de decisão baseada em dados."
        />
        <Benefit 
          icon={<FileSpreadsheet className="w-8 h-8 text-indigo-600" />} 
          title="Soberania Legal" 
          desc="Conformidade nativa com LGPD, garantindo que o cidadão é o único dono de seus dados sensíveis."
        />
      </div>
    </motion.div>
  );
}

function FeatureCard({ color, title, label }: any) {
  return (
    <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-xl shadow-slate-200/50 space-y-2">
      <div className={cn("w-2 h-8 rounded-full mb-4", color)}></div>
      <h3 className="text-4xl font-black tracking-tighter">{title}</h3>
      <p className="text-xs uppercase font-bold tracking-widest text-slate-400">{label}</p>
    </div>
  );
}

function Benefit({ icon, title, desc }: any) {
  return (
    <div className="space-y-4">
      <div className="p-4 bg-indigo-50 rounded-2xl inline-block">{icon}</div>
      <h4 className="text-xl font-bold text-slate-900">{title}</h4>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2">
      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
      <span>{text}</span>
    </div>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <a href="#" className="text-xs uppercase font-bold tracking-widest text-slate-400 hover:text-black transition-colors">
      {label}
    </a>
  );
}
