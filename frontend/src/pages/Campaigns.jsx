import React, { useState } from 'react';
import { 
  Plus, 
  Play, 
  Pause, 
  BarChart2, 
  Users, 
  MessageSquare, 
  CheckCircle2,
  Clock,
  Eye,
  Send,
  Edit2,
  Trash2,
  MoreHorizontal,
  Copy
} from 'lucide-react';
import { mockCampaigns } from '../data/mock';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';

const Campaigns = () => {
  const [campaigns] = useState([
    {
      id: '1',
      name: 'Promoção Relâmpago de Primavera',
      status: 'active',
      message: 'Olá, {{nome}}! \ud83d\udc4b Aproveite nossa promoção especial de Primavera com 30% OFF em todos os produtos. Válido apenas hoje!',
      segment: 'Clientes ativos nos últimos 30 dias',
      progress: 75,
      sent: 1458,
      delivered: 1094,
      read: 873,
      responded: 234,
      createdAt: '2025-01-28'
    },
    {
      id: '2',
      name: 'Reativação de Clientes Inativos',
      status: 'completed',
      message: 'Sentimos sua falta! \ud83d\ude22 Volte e ganhe 20% de desconto na sua próxima compra.',
      segment: 'Clientes inativos há mais de 60 dias',
      progress: 100,
      sent: 500,
      delivered: 480,
      read: 320,
      responded: 89,
      createdAt: '2025-01-25'
    },
    {
      id: '3',
      name: 'Lançamento Novo Produto',
      status: 'scheduled',
      message: 'Novidade chegando! \ud83d\ude80 Seja o primeiro a conhecer nosso novo produto.',
      segment: 'Todos os clientes',
      progress: 0,
      sent: 0,
      delivered: 0,
      read: 0,
      responded: 0,
      scheduledFor: '2025-02-01 10:00',
      createdAt: '2025-01-29'
    },
    {
      id: '4',
      name: 'Pesquisa de Satisfação',
      status: 'paused',
      message: 'Sua opinião é muito importante! \ud83d\udcdd Responda nossa pesquisa rápida.',
      segment: 'Clientes com compras recentes',
      progress: 45,
      sent: 200,
      delivered: 180,
      read: 95,
      responded: 42,
      createdAt: '2025-01-27'
    }
  ]);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full flex items-center gap-1"><Play className="w-3 h-3" /> Ativa</span>;
      case 'completed':
        return <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Concluída</span>;
      case 'scheduled':
        return <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full flex items-center gap-1"><Clock className="w-3 h-3" /> Agendada</span>;
      case 'paused':
        return <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full flex items-center gap-1"><Pause className="w-3 h-3" /> Pausada</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Campanhas</h1>
          <p className="text-gray-400 text-sm">Disparos em massa com inteligência</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Nova Campanha
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Send className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Total Enviados</p>
              <p className="text-xl font-bold text-white">2,158</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Entregues</p>
              <p className="text-xl font-bold text-white">1,754</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Lidos</p>
              <p className="text-xl font-bold text-white">1,288</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Responderam</p>
              <p className="text-xl font-bold text-white">365</p>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Builder Preview */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-4">Campanha de Marketing</h3>
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Nome da Campanha</label>
                <div className="bg-[#0a0a0f] border border-gray-800 rounded-lg p-3 text-white">
                  Promoção Relâmpago de Primavera
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Mensagem Personalizada</label>
                <div className="bg-[#0a0a0f] border border-gray-800 rounded-lg p-3 text-gray-300 text-sm">
                  Olá, <span className="text-cyan-400">{'{{nome}}'}</span>! \ud83d\udc4b Aproveite nossa promoção especial de Primavera com 30% OFF em todos os produtos. Válido apenas hoje!
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Segmentação</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    Clientes ativos nos últimos 30 dias
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    Interessados em produtos de verão
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-72">
            <div className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm">Progresso da campanha</span>
                <span className="text-purple-400 text-sm font-medium">75%</span>
              </div>
              <Progress value={75} className="h-2 mb-4" />
              <div className="grid grid-cols-2 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-white">1,458</p>
                  <p className="text-gray-500 text-xs">destinatários</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-green-400">1,094</p>
                  <p className="text-gray-500 text-xs">entregues</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-purple-400">873</p>
                  <p className="text-gray-500 text-xs">lidos</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-cyan-400">234</p>
                  <p className="text-gray-500 text-xs">responderam</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="space-y-4">
        <h3 className="text-white font-semibold">Todas as Campanhas</h3>
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5 hover:border-purple-500/30 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-white font-medium">{campaign.name}</h4>
                  {getStatusBadge(campaign.status)}
                </div>
                <p className="text-gray-400 text-sm max-w-xl truncate">{campaign.message}</p>
                <p className="text-gray-500 text-xs mt-2">Segmento: {campaign.segment}</p>
              </div>
              <div className="flex items-center gap-2">
                {campaign.status === 'active' && (
                  <Button variant="outline" size="sm" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    <Pause className="w-4 h-4 mr-1" /> Pausar
                  </Button>
                )}
                {campaign.status === 'paused' && (
                  <Button variant="outline" size="sm" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    <Play className="w-4 h-4 mr-1" /> Retomar
                  </Button>
                )}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-500 text-xs">Progresso</span>
                  <span className="text-gray-400 text-xs">{campaign.progress}%</span>
                </div>
                <Progress value={campaign.progress} className="h-1.5" />
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="text-center">
                  <p className="text-white font-medium">{campaign.sent.toLocaleString()}</p>
                  <p className="text-gray-500 text-xs">enviados</p>
                </div>
                <div className="text-center">
                  <p className="text-green-400 font-medium">{campaign.delivered.toLocaleString()}</p>
                  <p className="text-gray-500 text-xs">entregues</p>
                </div>
                <div className="text-center">
                  <p className="text-purple-400 font-medium">{campaign.read.toLocaleString()}</p>
                  <p className="text-gray-500 text-xs">lidos</p>
                </div>
                <div className="text-center">
                  <p className="text-cyan-400 font-medium">{campaign.responded.toLocaleString()}</p>
                  <p className="text-gray-500 text-xs">respostas</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Campaigns;
