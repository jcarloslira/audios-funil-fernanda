import React from 'react';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  DollarSign,
  Flame,
  ThermometerSun,
  Snowflake,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  Bot,
  Zap
} from 'lucide-react';
import { mockStats, mockPipelineColumns, mockAITips, mockWhatsAppAccount } from '../data/mock';

const Dashboard = () => {
  const statCards = [
    {
      title: 'Total Leads',
      value: mockStats.totalLeads,
      subtitle: `${mockStats.hotLeads} 🔥 ${mockStats.warmLeads} 🌡️ ${mockStats.coldLeads} ❄️`,
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      trend: '+12%',
      trendUp: true
    },
    {
      title: 'Valor Total',
      value: `R$ ${mockStats.totalValue.toLocaleString('pt-BR')}`,
      subtitle: `Média: R$ ${mockStats.averageValue.toLocaleString('pt-BR')}`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      trend: '+8%',
      trendUp: true
    },
    {
      title: 'Conversão',
      value: `${mockStats.conversionRate}%`,
      subtitle: `${mockStats.convertedLeads} de ${mockStats.totalLeads} leads`,
      icon: TrendingUp,
      color: 'from-purple-500 to-violet-500',
      trend: '+5%',
      trendUp: true
    },
    {
      title: 'Prioritários',
      value: mockStats.priorityLeads,
      subtitle: `${mockStats.warmLeads} médio, ${mockStats.coldLeads} baixo`,
      icon: Flame,
      color: 'from-orange-500 to-red-500',
      trend: '-2%',
      trendUp: false
    },
    {
      title: 'Em Andamento',
      value: mockStats.activeLeads,
      subtitle: 'Leads ativos no pipeline',
      icon: Activity,
      color: 'from-cyan-500 to-blue-500',
      trend: '+15%',
      trendUp: true
    },
    {
      title: 'Performance',
      value: '🔥',
      subtitle: 'Excelente',
      icon: Zap,
      color: 'from-yellow-500 to-orange-500',
      isEmoji: true
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm">Visão geral do seu CRM com IA</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm">Online</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat, index) => (
          <div 
            key={index}
            className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4 hover:border-gray-700/50 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              {stat.trend && (
                <div className={`flex items-center gap-1 text-xs ${
                  stat.trendUp ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.trend}
                </div>
              )}
            </div>
            <p className="text-gray-400 text-xs mb-1">{stat.title}</p>
            <p className={`font-bold mb-1 ${stat.isEmoji ? 'text-3xl' : 'text-xl text-white'}`}>
              {stat.value}
            </p>
            <p className="text-gray-500 text-xs">{stat.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Tips Card */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Assistente IA</h3>
              <p className="text-gray-500 text-xs">Dicas em tempo real</p>
            </div>
            <div className="ml-auto px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
              Online
            </div>
          </div>
          
          <div className="flex gap-2 mb-4">
            {['Dicas', 'Estratégias', 'Objeções'].map((tab, i) => (
              <button
                key={tab}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  i === 0 
                    ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {mockAITips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <span className="text-purple-400 mt-0.5">•</span>
                <span className="text-gray-300">{tip}</span>
              </div>
            ))}
          </div>

          <p className="text-gray-500 text-xs mt-4 pt-4 border-t border-gray-800/50">
            Análise baseada no histórico
          </p>
        </div>

        {/* Pipeline Overview */}
        <div className="lg:col-span-2 bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold">Pipeline de Atendimento</h3>
              <p className="text-gray-500 text-xs">Visão geral das etapas</p>
            </div>
            <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
              Ver completo
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {mockPipelineColumns.map((column) => (
              <div key={column.id} className="bg-[#0a0a0f] rounded-lg p-3 border border-gray-800/30">
                <div className="flex items-center gap-2 mb-3">
                  <h4 className="text-gray-300 text-xs font-medium truncate">{column.title}</h4>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">{column.leads.length}</span>
                  <span className="text-gray-500 text-xs">leads</span>
                </div>
                {column.totalValue && (
                  <p className="text-green-400 text-xs mt-1">
                    R$ {column.totalValue.toLocaleString('pt-BR')}
                  </p>
                )}
                <div className="mt-3 flex -space-x-2">
                  {column.leads.slice(0, 3).map((lead, i) => (
                    <div 
                      key={lead.id}
                      className={`w-7 h-7 rounded-full border-2 border-[#0a0a0f] flex items-center justify-center text-xs font-medium ${
                        lead.temperature === 'hot' ? 'bg-red-500/30 text-red-400' :
                        lead.temperature === 'warm' ? 'bg-yellow-500/30 text-yellow-400' :
                        'bg-blue-500/30 text-blue-400'
                      }`}
                    >
                      {lead.name.charAt(0)}
                    </div>
                  ))}
                  {column.leads.length > 3 && (
                    <div className="w-7 h-7 rounded-full border-2 border-[#0a0a0f] bg-gray-700 flex items-center justify-center text-xs text-gray-300">
                      +{column.leads.length - 3}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WhatsApp Status */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">WhatsApp Conectado</h3>
              <p className="text-gray-500 text-xs">{mockWhatsAppAccount.name}</p>
            </div>
            <div className="ml-auto px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
              Ativo
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-[#0a0a0f] rounded-lg">
              <p className="text-xl font-bold text-white">{mockWhatsAppAccount.messages.toLocaleString()}</p>
              <p className="text-gray-500 text-xs">Mensagens</p>
            </div>
            <div className="text-center p-3 bg-[#0a0a0f] rounded-lg">
              <p className="text-xl font-bold text-white">{mockWhatsAppAccount.availability}%</p>
              <p className="text-gray-500 text-xs">Disponível</p>
            </div>
            <div className="text-center p-3 bg-[#0a0a0f] rounded-lg">
              <p className="text-xl font-bold text-green-400">✓</p>
              <p className="text-gray-500 text-xs">Conectado</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">Agente IA ativo e monitorando conversas</span>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            {[
              { action: 'Novo lead adicionado', name: 'Pedro Gomes', time: '2 min atrás', type: 'lead' },
              { action: 'Mensagem enviada', name: 'Fernanda Alves', time: '5 min atrás', type: 'message' },
              { action: 'Lead movido para Negociação', name: 'Lucas Pereira', time: '15 min atrás', type: 'move' },
              { action: 'Agendamento confirmado', name: 'Maria Santos', time: '1h atrás', type: 'schedule' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-[#0a0a0f] rounded-lg hover:bg-gray-800/30 transition-colors">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'lead' ? 'bg-blue-500/20 text-blue-400' :
                  activity.type === 'message' ? 'bg-green-500/20 text-green-400' :
                  activity.type === 'move' ? 'bg-purple-500/20 text-purple-400' :
                  'bg-orange-500/20 text-orange-400'
                }`}>
                  {activity.type === 'lead' ? <Users className="w-4 h-4" /> :
                   activity.type === 'message' ? <MessageSquare className="w-4 h-4" /> :
                   activity.type === 'move' ? <TrendingUp className="w-4 h-4" /> :
                   <Clock className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-gray-500 text-xs truncate">{activity.name}</p>
                </div>
                <span className="text-gray-500 text-xs whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
