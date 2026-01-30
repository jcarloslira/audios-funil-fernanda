import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Phone, 
  MessageSquare, 
  Flame,
  ThermometerSun,
  Snowflake,
  GripVertical,
  Filter,
  ArrowUpDown
} from 'lucide-react';
import { mockPipelineColumns, mockStats } from '../data/mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const Pipeline = () => {
  const [columns, setColumns] = useState(mockPipelineColumns);
  const [searchTerm, setSearchTerm] = useState('');

  const getTemperatureIcon = (temp) => {
    switch(temp) {
      case 'hot': return <Flame className="w-4 h-4 text-red-400" />;
      case 'warm': return <ThermometerSun className="w-4 h-4 text-yellow-400" />;
      case 'cold': return <Snowflake className="w-4 h-4 text-blue-400" />;
      default: return null;
    }
  };

  const getTemperatureClass = (temp) => {
    switch(temp) {
      case 'hot': return 'border-l-red-500 bg-red-500/5';
      case 'warm': return 'border-l-yellow-500 bg-yellow-500/5';
      case 'cold': return 'border-l-blue-500 bg-blue-500/5';
      default: return 'border-l-gray-500';
    }
  };

  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'high': return <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full">quente</span>;
      case 'medium': return <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">morno</span>;
      case 'low': return <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">frio</span>;
      default: return null;
    }
  };

  return (
    <div className="h-[calc(100vh-48px)] flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Pipeline</h1>
            <p className="text-gray-400 text-sm">Gerencie seus leads em um Kanban inteligente com IA</p>
          </div>
          <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Novo Lead
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-4">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-lg p-3">
            <p className="text-gray-400 text-xs">Total Leads</p>
            <p className="text-xl font-bold text-white">{mockStats.totalLeads}</p>
            <p className="text-gray-500 text-xs">{mockStats.hotLeads} 🔥 {mockStats.warmLeads} 🌡️ {mockStats.coldLeads} ❄️</p>
          </div>
          <div className="bg-[#12121a] border border-gray-800/50 rounded-lg p-3">
            <p className="text-gray-400 text-xs">Valor Total</p>
            <p className="text-xl font-bold text-white">R$ {mockStats.totalValue.toLocaleString('pt-BR')}</p>
            <p className="text-gray-500 text-xs">Média: R$ {mockStats.averageValue.toLocaleString('pt-BR')}</p>
          </div>
          <div className="bg-[#12121a] border border-gray-800/50 rounded-lg p-3">
            <p className="text-gray-400 text-xs">Conversão</p>
            <p className="text-xl font-bold text-white">{mockStats.conversionRate}%</p>
            <p className="text-gray-500 text-xs">{mockStats.convertedLeads} de {mockStats.totalLeads} leads</p>
          </div>
          <div className="bg-[#12121a] border border-gray-800/50 rounded-lg p-3">
            <p className="text-gray-400 text-xs">Prioritários</p>
            <p className="text-xl font-bold text-white">{mockStats.priorityLeads}</p>
            <p className="text-gray-500 text-xs">{mockStats.warmLeads} médio, {mockStats.coldLeads} baixo</p>
          </div>
          <div className="bg-[#12121a] border border-gray-800/50 rounded-lg p-3">
            <p className="text-gray-400 text-xs">Em Andamento</p>
            <p className="text-xl font-bold text-white">{mockStats.activeLeads}</p>
            <p className="text-gray-500 text-xs">Leads ativos</p>
          </div>
          <div className="bg-[#12121a] border border-gray-800/50 rounded-lg p-3">
            <p className="text-gray-400 text-xs">Performance</p>
            <p className="text-xl font-bold">🔥</p>
            <p className="text-green-400 text-xs">Excelente</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input 
              placeholder="Buscar leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-[#12121a] border-gray-800 text-white placeholder:text-gray-500"
            />
          </div>
          <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
          <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
            <ArrowUpDown className="w-4 h-4 mr-2" />
            Ordenar
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 min-w-max pb-4 h-full">
          {columns.map((column) => (
            <div key={column.id} className="w-80 flex flex-col bg-[#0d0d14] rounded-xl border border-gray-800/50">
              {/* Column Header */}
              <div className="p-4 border-b border-gray-800/50">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-semibold text-sm">{column.title}</h3>
                  <span className="text-gray-500 text-xs">{column.leads.length} leads</span>
                </div>
                {column.totalValue && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Total: R$ {column.totalValue.toLocaleString('pt-BR')}</span>
                    <span className="text-gray-500">Média: R$ {Math.round(column.totalValue / column.leads.length).toLocaleString('pt-BR')}</span>
                  </div>
                )}
                {column.id === 'pre-qualified' && (
                  <div className="flex gap-2 mt-2 text-xs">
                    <span className="text-gray-400">Quente: {column.leads.filter(l => l.temperature === 'hot').length}</span>
                    <span className="text-gray-400">Morno: {column.leads.filter(l => l.temperature === 'warm').length}</span>
                    <span className="text-gray-400">Frio: {column.leads.filter(l => l.temperature === 'cold').length}</span>
                  </div>
                )}
              </div>

              {/* Cards */}
              <div className="flex-1 p-3 space-y-3 overflow-y-auto">
                {column.leads.map((lead, index) => (
                  <div 
                    key={lead.id}
                    className={`bg-[#12121a] rounded-lg border border-gray-800/50 p-3 cursor-pointer hover:border-purple-500/30 transition-all duration-200 border-l-4 ${getTemperatureClass(lead.temperature)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-4 h-4 text-gray-600 cursor-grab" />
                        <span className="text-white font-medium text-sm">{lead.name}</span>
                        {getTemperatureIcon(lead.temperature)}
                      </div>
                      <button className="text-gray-500 hover:text-white transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>

                    {lead.probability !== undefined && (
                      <div className="mb-2">
                        <span className="text-gray-400 text-xs">{lead.probability}%</span>
                        <div className="h-1 bg-gray-700 rounded-full mt-1">
                          <div 
                            className={`h-full rounded-full ${
                              lead.temperature === 'hot' ? 'bg-red-500' :
                              lead.temperature === 'warm' ? 'bg-yellow-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${lead.probability}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {lead.status && (
                      <p className="text-gray-400 text-xs mb-2">{lead.status}</p>
                    )}

                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green-400 font-semibold text-sm">
                        R$ {lead.value?.toLocaleString('pt-BR')}
                      </span>
                      {lead.priority && getPriorityBadge(lead.priority)}
                    </div>

                    {/* Lead Stats */}
                    <div className="flex flex-wrap gap-1 text-xs">
                      <span className="px-2 py-1 bg-gray-800/50 text-gray-400 rounded">
                        {lead.conversations} conversas
                      </span>
                      <span className="px-2 py-1 bg-gray-800/50 text-gray-400 rounded">
                        {lead.triggers} disparos
                      </span>
                      <span className="px-2 py-1 bg-gray-800/50 text-gray-400 rounded">
                        {lead.remarket} remarket
                      </span>
                      <span className="px-2 py-1 bg-gray-800/50 text-gray-400 rounded">
                        {lead.automations} automações
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-800/50">
                      <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-green-500/10 text-green-400 rounded-lg text-xs hover:bg-green-500/20 transition-colors">
                        <MessageSquare className="w-3 h-3" />
                        Chat
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-blue-500/10 text-blue-400 rounded-lg text-xs hover:bg-blue-500/20 transition-colors">
                        <Phone className="w-3 h-3" />
                        Ligar
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Card Button */}
              <div className="p-3 border-t border-gray-800/50">
                <button className="w-full py-2 border border-dashed border-gray-700 rounded-lg text-gray-500 text-sm hover:border-purple-500/50 hover:text-purple-400 transition-all duration-200">
                  + Adicionar Lead
                </button>
              </div>
            </div>
          ))}

          {/* Add Column Button */}
          <div className="w-80 flex items-center justify-center bg-[#0d0d14]/50 rounded-xl border border-dashed border-gray-800/50 hover:border-purple-500/30 transition-colors cursor-pointer">
            <button className="flex flex-col items-center gap-2 text-gray-500 hover:text-purple-400 transition-colors">
              <Plus className="w-8 h-8" />
              <span className="text-sm">Nova Etapa</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pipeline;
