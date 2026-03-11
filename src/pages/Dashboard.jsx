import { useEffect, useState } from "react";
import api from "../services/api";
import { Users, Clock, Activity, Plus, Calendar } from "lucide-react";

export default function Dashboard() {
  const [consultas, setConsultas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const res = await api.get("/consulta/minhas");
        setConsultas(res.data || []);
      } catch (err) { console.error(err); } 
      finally { setLoading(false); }
    }
    carregar();
  }, []);

  const agora = new Date();
  const hoje = consultas.filter(c => c.data && new Date(c.data).toDateString() === agora.toDateString());
  const futuras = consultas.filter(c => c.data && new Date(c.data) > agora)
                           .sort((a, b) => new Date(a.data) - new Date(b.data));
  const proxima = futuras[0];

  if (loading) return <div className="h-screen flex items-center justify-center bg-indigo-900 text-white font-black text-2xl animate-pulse tracking-tighter">CARREGANDO DADOS...</div>;

  return (
    <div className="flex-1 bg-slate-200 min-h-screen p-6 md:p-10 font-sans">
      
      {/* HEADER DE IMPACTO */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 bg-white p-8 rounded-[2rem] border-b-8 border-indigo-600 shadow-xl gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 uppercase italic leading-none">Visão Geral</h1>
          <p className="text-slate-400 font-bold mt-2 flex items-center gap-2 uppercase text-xs">
            <Calendar size={14} className="text-indigo-600"/> {agora.toLocaleDateString('pt-BR', { dateStyle: 'full' })}
          </p>
        </div>
        <button className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-black transition-all shadow-lg active:scale-95 flex items-center gap-3">
          <Plus size={24} /> NOVO AGENDAMENTO
        </button>
      </div>

      {/* GRID DE CARDS COM SOMBRAS COLORIDAS (DIVISÃO TOTAL) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <StatCard 
          label="Total de Atendimentos" 
          valor={consultas.length} 
          icon={<Users size={35}/>} 
          color="text-blue-600" 
          border="border-blue-600"
          shadow="shadow-blue-200"
        />
        <StatCard 
          label="Consultas para Hoje" 
          valor={hoje.length} 
          icon={<Activity size={35}/>} 
          color="text-emerald-600" 
          border="border-emerald-600"
          shadow="shadow-emerald-200"
        />
        <StatCard 
          label="Próximo Paciente" 
          valor={proxima ? new Date(proxima.data).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'}) : "--:--"} 
          icon={<Clock size={35}/>} 
          color="text-indigo-600" 
          border="border-indigo-600" 
          shadow="shadow-indigo-200"
        />
      </div>

      {/* TABELA COM DESIGN DE "LISTA DE SISTEMA" */}
      <div className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-slate-100 overflow-hidden">
        <div className="bg-slate-900 p-6 flex justify-between items-center">
          <h2 className="text-white font-black uppercase tracking-widest text-sm">Próximos na Fila</h2>
          <div className="w-3 h-3 bg-emerald-400 rounded-full animate-ping"></div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                <th className="px-10 py-5">Nome do Paciente</th>
                <th className="px-10 py-5">Médico Responsável</th>
                <th className="px-10 py-5 text-right">Data e Hora</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {futuras.slice(0, 5).map((c) => (
                <tr key={c.id} className="hover:bg-indigo-50/50 transition-colors group">
                  <td className="px-10 py-6">
                    <span className="font-black text-slate-800 text-lg group-hover:text-indigo-600 transition-colors uppercase">{c.paciente}</span>
                  </td>
                  <td className="px-10 py-6 text-slate-500 font-bold uppercase text-xs">{c.medico}</td>
                  <td className="px-10 py-6 text-right">
                    <span className="bg-slate-900 text-white px-4 py-2 rounded-xl font-mono font-bold text-sm shadow-md">
                      {new Date(c.data).toLocaleString('pt-BR')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, valor, icon, color, border, shadow }) {
  return (
    <div className={`bg-white p-8 rounded-[2rem] border-t-8 ${border} ${shadow} shadow-2xl flex items-center justify-between group hover:-translate-y-2 transition-all`}>
      <div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">{label}</p>
        <p className={`text-5xl font-black ${color} tracking-tighter`}>{valor}</p>
      </div>
      <div className={`p-4 rounded-2xl bg-slate-50 ${color} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </div>
  );
}