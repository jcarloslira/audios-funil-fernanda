import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Download
} from 'lucide-react';
import { Button } from '../components/ui/button';

const Reports = () => {
  const metrics = [
    { title: 'Total de Vendas', value: 'R$ 45.231', change: '+12.5%', up: true, icon: DollarSign, color: 'from-green-500 to-emerald-500' },
    { title: 'Novos Leads', value: '234', change: '+8.2%', up: true, icon: Users, color: 'from-blue-500 to-cyan-500' },
    { title: 'Taxa de Conversão', value: '32.5%', change: '+3.1%', up: true, icon: TrendingUp, color: 'from-purple-500 to-violet-500' },
    { title: 'Mensagens Enviadas', value: '12.847', change: '-2.4%', up: false, icon: MessageSquare, color: 'from-orange-500 to-red-500' },
  ];

  const recentSales = [
    { name: 'Pedro Gomes', email: 'pedro@email.com', value: 'R$ 1.999', date: 'Hoje' },
    { name: 'Maria Santos', email: 'maria@email.com', value: 'R$ 499', date: 'Hoje' },
    { name: 'Carlos Lima', email: 'carlos@email.com', value: 'R$ 2.499', date: 'Ontem' },
    { name: 'Ana Paula', email: 'ana@email.com', value: 'R$ 899', date: 'Ontem' },
    { name: 'Fernanda Alves', email: 'fernanda@email.com', value: 'R$ 3.499', date: '2 dias' },
  ];

  const topPerformers = [
    { name: 'Agente Principal', conversations: 1247, conversions: 89, rate: '7.1%' },
    { name: 'Campanha Verão', conversations: 856, conversions: 67, rate: '7.8%' },
    { name: 'Reativação', conversations: 432, conversions: 45, rate: '10.4%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Relatórios</h1>
          <p className="text-gray-400 text-sm">Análise completa de performance e métricas</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
            <Calendar className="w-4 h-4 mr-2" />
            Últimos 30 dias
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5 hover:border-gray-700/50 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${metric.up ? 'text-green-400' : 'text-red-400'}`}>
                {metric.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {metric.change}
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">{metric.title}</p>
            <p className="text-2xl font-bold text-white">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Placeholder */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Vendas por Período</h3>
            <div className="flex gap-2">
              {['7D', '30D', '90D', '1A'].map((period, i) => (
                <button
                  key={period}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                    i === 1
                      ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          
          {/* Chart Visualization */}
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {[65, 45, 78, 52, 89, 67, 95, 72, 85, 60, 92, 78].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-purple-600 to-violet-500 rounded-t-md transition-all duration-500 hover:from-purple-500 hover:to-violet-400"
                  style={{ height: `${height}%` }}
                />
                <span className="text-gray-500 text-xs">{i + 1}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs mt-4">Dias do mês</p>
        </div>

        {/* Recent Sales */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Vendas Recentes</h3>
          <div className="space-y-4">
            {recentSales.map((sale, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">{sale.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{sale.name}</p>
                    <p className="text-gray-500 text-xs">{sale.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-semibold">{sale.value}</p>
                  <p className="text-gray-500 text-xs">{sale.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Top Performers</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-800/50">
                <th className="pb-3 text-gray-400 font-medium text-sm">Nome</th>
                <th className="pb-3 text-gray-400 font-medium text-sm">Conversas</th>
                <th className="pb-3 text-gray-400 font-medium text-sm">Conversões</th>
                <th className="pb-3 text-gray-400 font-medium text-sm">Taxa</th>
                <th className="pb-3 text-gray-400 font-medium text-sm">Tendência</th>
              </tr>
            </thead>
            <tbody>
              {topPerformers.map((performer, index) => (
                <tr key={index} className="border-b border-gray-800/30">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                        index === 1 ? 'bg-gray-500/20 text-gray-400' :
                        'bg-orange-500/20 text-orange-400'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="text-white font-medium">{performer.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-300">{performer.conversations.toLocaleString()}</td>
                  <td className="py-4 text-gray-300">{performer.conversions}</td>
                  <td className="py-4 text-green-400 font-medium">{performer.rate}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-1 text-green-400">
                      <ArrowUpRight className="w-4 h-4" />
                      <span className="text-sm">+{(Math.random() * 5 + 1).toFixed(1)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-6">Funil de Conversão</h3>
        <div className="flex items-center justify-center gap-4">
          {[
            { label: 'Visitantes', value: 10000, color: 'from-blue-500 to-cyan-500', width: '100%' },
            { label: 'Leads', value: 2500, color: 'from-purple-500 to-violet-500', width: '75%' },
            { label: 'Qualificados', value: 800, color: 'from-orange-500 to-red-500', width: '50%' },
            { label: 'Clientes', value: 325, color: 'from-green-500 to-emerald-500', width: '25%' },
          ].map((stage, index) => (
            <div key={index} className="flex-1 text-center">
              <div 
                className={`h-32 bg-gradient-to-t ${stage.color} rounded-lg mb-3 mx-auto transition-all duration-300 hover:opacity-80`}
                style={{ width: stage.width }}
              />
              <p className="text-white font-semibold">{stage.value.toLocaleString()}</p>
              <p className="text-gray-400 text-sm">{stage.label}</p>
              {index < 3 && (
                <p className="text-gray-500 text-xs mt-1">
                  {(([
                    { label: 'Visitantes', value: 10000 },
                    { label: 'Leads', value: 2500 },
                    { label: 'Qualificados', value: 800 },
                    { label: 'Clientes', value: 325 },
                  ][index + 1].value / stage.value) * 100).toFixed(1)}% conversão
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
