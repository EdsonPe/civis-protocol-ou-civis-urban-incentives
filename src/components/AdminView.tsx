import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  Activity, 
  Users, 
  TrendingUp, 
  Map as MapIcon, 
  CheckCircle2, 
  Clock,
  ShieldCheck,
  Search
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const data = [
  { name: 'Seg', acoes: 4500, validas: 4100 },
  { name: 'Ter', acoes: 5200, validas: 4800 },
  { name: 'Qua', acoes: 6100, validas: 5900 },
  { name: 'Qui', acoes: 5800, validas: 5600 },
  { name: 'Sex', acoes: 7200, validas: 6800 },
  { name: 'Sab', acoes: 8500, validas: 8200 },
  { name: 'Dom', acoes: 7800, validas: 7400 },
];

const impactData = [
  { time: '00:00', value: 10 },
  { time: '04:00', value: 5 },
  { time: '08:00', value: 45 },
  { time: '12:00', value: 80 },
  { time: '16:00', value: 65 },
  { time: '20:00', value: 30 },
  { time: '23:59', value: 15 },
];

export default function AdminView() {
  return (
    <div className="flex flex-col h-full bg-[#E4E3E0] text-[#141414] font-sans">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-[#141414]">
        <div className="flex items-center gap-4">
          <Activity className="w-6 h-6" />
          <h2 className="text-xl font-bold tracking-tight uppercase">Dashboard de Governança Urbana</h2>
          <span className="px-2 py-1 bg-[#141414] text-[#E4E3E0] text-[10px] font-mono rounded">LIVE OPS v2.4</span>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50" />
            <input 
              type="text" 
              placeholder="PESQUISAR ZONA/ID" 
              className="bg-transparent border border-[#141414] pl-9 pr-4 py-2 text-xs font-mono focus:outline-none placeholder:opacity-30 w-64"
            />
          </div>
          <button className="px-4 py-2 border border-[#141414] text-xs font-bold hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors uppercase">
            Exportar Logs
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6 grid grid-cols-12 gap-6">
        
        {/* Key Metrics */}
        <div className="col-span-12 grid grid-cols-4 gap-6">
          <StatCard 
            label="Cidadãos Ativos" 
            value="248,392" 
            change="+12.4%" 
            icon={<Users className="w-4 h-4" />} 
          />
          <StatCard 
            label="Incentivos Liquidados" 
            value="R$ 1.4M" 
            change="+5.2%" 
            icon={<TrendingUp className="w-4 h-4" />} 
          />
          <StatCard 
            label="Precisão IA (Visão)" 
            value="98.2%" 
            change="+0.4%" 
            icon={<ShieldCheck className="w-4 h-4" />} 
          />
          <StatCard 
            label="MTTR (Zona Alfa)" 
            value="4h 12m" 
            change="-18%" 
            icon={<Clock className="w-4 h-4" />} 
            positive={true}
          />
        </div>

        {/* Charts Section */}
        <div className="col-span-8 bg-white border border-[#141414] p-6 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif italic text-xs uppercase opacity-60 tracking-widest">Fluxo de Engajamento Semanal</h3>
            <div className="flex gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-[#141414]"></div> AÇÕES TOTAIS</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-[#E4E3E0] border border-[#141414]"></div> VALIDADAS</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={0}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#141414" strokeOpacity={0.1} />
                <XAxis 
                  dataKey="name" 
                  axisLine={{ stroke: '#141414' }} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontFamily: 'monospace' }}
                />
                <YAxis 
                  axisLine={{ stroke: '#141414' }} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontFamily: 'monospace' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#141414', 
                    color: '#E4E3E0', 
                    border: 'none',
                    fontFamily: 'monospace',
                    fontSize: '10px'
                  }} 
                />
                <Bar dataKey="acoes" fill="#141414" />
                <Bar dataKey="validas" fill="#A8A7A4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hotzones / Map Info */}
        <div className="col-span-4 bg-white border border-[#141414] p-6">
          <h3 className="font-serif italic text-xs uppercase opacity-60 tracking-widest mb-6">Zonas de Calor Reais</h3>
          <div className="space-y-4">
            <HotZone name="Distrito Industrial" priority="ALTA" status="94% RESOLVIDO" />
            <HotZone name="Centro Histórico" priority="CRÍTICA" status="62% RESOLVIDO" />
            <HotZone name="Vale do Oeste" priority="MÉDIA" status="88% RESOLVIDO" />
            <HotZone name="Bairro Primavera" priority="BAIXA" status="99% RESOLVIDO" />
          </div>
          
          <div className="mt-8 pt-8 border-t border-[#141414] border-dashed">
            <h3 className="font-serif italic text-xs uppercase opacity-60 tracking-widest mb-4">Eficiência Energética</h3>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={impactData}>
                  <Area type="monotone" dataKey="value" stroke="#141414" fill="#141414" fillOpacity={0.1} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] font-mono mt-2 opacity-50">Impacto em iluminação inteligente baseada em presença comunitária.</p>
          </div>
        </div>

        {/* Real-time Logs */}
        <div className="col-span-12 border border-[#141414]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#141414]">
                <th className="font-serif italic text-[11px] p-4 opacity-50 uppercase tracking-widest">ID Log</th>
                <th className="font-serif italic text-[11px] p-4 opacity-50 uppercase tracking-widest">Tipo de Ocorrência</th>
                <th className="font-serif italic text-[11px] p-4 opacity-50 uppercase tracking-widest">Localização</th>
                <th className="font-serif italic text-[11px] p-4 opacity-50 uppercase tracking-widest">Status IA</th>
                <th className="font-serif italic text-[11px] p-4 opacity-50 uppercase tracking-widest">Recompensa</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[10px]">
              <LogRow id="#CV-9283" type="Dano em Calçada" loc="Zona 4, Q12" status="VALIDO" reward="R$ 1,20" />
              <LogRow id="#CV-9284" type="Poste Apagado" loc="Rua das Palmas" status="VALIDO" reward="R$ 1,50" />
              <LogRow id="#CV-9285" type="Entulho Irregular" loc="Av. Central" status="REJEITADO (DUPLICATA)" reward="R$ 0,00" />
              <LogRow id="#CV-9286" type="Sinalização Oculta" loc="Bairro Sul" status="PROCESSANDO" reward="---" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, icon, positive = false }: any) {
  return (
    <div className="bg-white border border-[#141414] p-4 space-y-1">
      <div className="flex items-center justify-between opacity-50">
        <span className="text-[10px] font-mono uppercase tracking-wider">{label}</span>
        {icon}
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-bold font-mono tracking-tighter">{value}</span>
        <span className={cn(
          "text-[10px] font-mono font-bold",
          positive ? "text-emerald-600" : "text-[#141414]"
        )}>{change}</span>
      </div>
    </div>
  );
}

function HotZone({ name, priority, status }: any) {
  return (
    <div className="flex items-center justify-between group cursor-pointer hover:bg-[#141414] hover:text-[#E4E3E0] p-2 transition-colors border-l-2 border-[#141414]">
      <div>
        <div className="text-[10px] font-bold uppercase">{name}</div>
        <div className="text-[9px] opacity-60 font-mono italic">{status}</div>
      </div>
      <span className={cn(
        "text-[9px] font-mono px-1 border border-current",
        priority === 'CRÍTICA' ? "bg-red-500 text-white border-red-500" : ""
      )}>{priority}</span>
    </div>
  );
}

function LogRow({ id, type, loc, status, reward }: any) {
  return (
    <tr className="border-b border-[#141414]/10 hover:bg-[#141414] hover:text-[#E4E3E0] cursor-default transition-colors">
      <td className="p-4">{id}</td>
      <td className="p-4 uppercase">{type}</td>
      <td className="p-4">{loc}</td>
      <td className="p-4">
        <span className={cn(
          "px-1",
          status === 'VALIDO' && "bg-emerald-200 text-emerald-900",
          status === 'REJEITADO (DUPLICATA)' && "bg-red-200 text-red-900"
        )}>{status}</span>
      </td>
      <td className="p-4 font-bold">{reward}</td>
    </tr>
  );
}
