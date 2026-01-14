
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  Download, 
  ChevronDown, 
  MoreVertical,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';

const SalesList: React.FC = () => {
  const [dateRange, setDateRange] = useState('7_days');

  const sales = [
    { id: 'SCN-1001', customer: 'João Silva', items: 3, total: 345.90, status: 'Pago', date: 'Hoje, 10:45', method: 'Cartão Cred.' },
    { id: 'SCN-1002', customer: 'Maria Oliveira', items: 1, total: 89.00, status: 'Pendente', date: 'Hoje, 09:12', method: 'PIX' },
    { id: 'SCN-1003', customer: 'Carlos Pereira', items: 5, total: 1240.50, status: 'Pago', date: 'Ontem, 20:30', method: 'Cartão Cred.' },
    { id: 'SCN-1004', customer: 'Ana Costa', items: 2, total: 45.30, status: 'Cancelado', date: 'Ontem, 16:22', method: 'Boleto' },
    { id: 'SCN-1005', customer: 'Roberto Souza', items: 1, total: 159.90, status: 'Pago', date: 'Ontem, 11:05', method: 'Cartão Deb.' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pago': return 'bg-emerald-50 text-emerald-600';
      case 'Pendente': return 'bg-amber-50 text-amber-600';
      case 'Cancelado': return 'bg-rose-50 text-rose-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pago': return <CheckCircle2 className="w-3.5 h-3.5" />;
      case 'Pendente': return <Clock className="w-3.5 h-3.5" />;
      case 'Cancelado': return <XCircle className="w-3.5 h-3.5" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Histórico de Vendas</h1>
          <p className="text-slate-500">Gerencie todos os pedidos realizados no seu marketplace.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white p-1 border border-slate-200 rounded-2xl shadow-sm">
            <button 
              onClick={() => setDateRange('today')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${dateRange === 'today' ? 'bg-orange-50 text-orange-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Hoje
            </button>
            <button 
              onClick={() => setDateRange('7_days')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${dateRange === '7_days' ? 'bg-orange-50 text-orange-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              7 Dias
            </button>
            <button 
              onClick={() => setDateRange('month')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${dateRange === 'month' ? 'bg-orange-50 text-orange-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Este Mês
            </button>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 font-bold hover:bg-slate-50 transition-all text-sm shadow-sm">
            <Calendar className="w-4 h-4" />
            Personalizar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-primary-gradient p-6 rounded-[2rem] text-white shadow-xl shadow-orange-500/20">
          <div className="flex justify-between items-start mb-4">
            <TrendingUp className="w-8 h-8 opacity-40" />
            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/20 rounded-lg">Performance +18%</span>
          </div>
          <p className="text-white/70 text-sm font-medium">Vendas no Período</p>
          <h3 className="text-3xl font-bold mt-1">R$ 45.280,00</h3>
        </div>
        <div className="bg-slate-900 p-6 rounded-[2rem] text-white shadow-xl shadow-slate-900/20">
          <div className="flex justify-between items-start mb-4">
            <Clock className="w-8 h-8 opacity-40" />
            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/10 rounded-lg">Fila de espera</span>
          </div>
          <p className="text-white/70 text-sm font-medium">Aguardando Pagamento</p>
          <h3 className="text-3xl font-bold mt-1">12 Pedidos</h3>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 opacity-40" />
            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg">Taxa de Conversão</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Pedidos Finalizados</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">84.5%</h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Nº Pedido ou Cliente..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl font-bold hover:bg-slate-100 transition-all text-sm">
              <Filter className="w-4 h-4" />
              Filtros Avançados
            </button>
          </div>
          <button className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900">
            <Download className="w-4 h-4" />
            Exportar Relatório
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Pedido</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Cliente</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Data & Hora</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Itens</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Método</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Total</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-4 font-bold text-slate-900">{sale.id}</td>
                  <td className="px-8 py-4 font-medium text-slate-700">{sale.customer}</td>
                  <td className="px-8 py-4 text-sm text-slate-500">{sale.date}</td>
                  <td className="px-8 py-4 text-sm text-slate-500 text-center">{sale.items}</td>
                  <td className="px-8 py-4">
                    <span className={`flex items-center gap-1.5 w-fit px-3 py-1 text-[10px] font-bold rounded-full uppercase ${getStatusColor(sale.status)}`}>
                      {getStatusIcon(sale.status)}
                      {sale.status}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">{sale.method}</td>
                  <td className="px-8 py-4 font-bold text-slate-900">R$ {sale.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                  <td className="px-8 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-slate-50 flex items-center justify-between">
          <p className="text-sm text-slate-500">Mostrando <span className="font-bold text-slate-900">5</span> de <span className="font-bold text-slate-900">142</span> vendas</p>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
              <ChevronDown className="w-4 h-4 rotate-90" />
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map(p => (
                <button key={p} className={`w-8 h-8 text-xs font-bold rounded-lg transition-all ${p === 1 ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/20' : 'text-slate-500 hover:bg-slate-50'}`}>
                  {p}
                </button>
              ))}
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:bg-slate-50">
              <ChevronDown className="w-4 h-4 -rotate-90" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesList;
