import React, { useState } from 'react';
import { 
  Plus, 
  Check, 
  ExternalLink, 
  RefreshCw,
  Settings,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../components/ui/button';

const Integrations = () => {
  const integrations = [
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      description: 'Catálogo completo com imagens, preços e descrições dos produtos',
      icon: '🛍️',
      status: 'connected',
      category: 'E-commerce'
    },
    {
      id: 'mercadopago',
      name: 'Mercado Pago',
      description: 'Pagamentos via PIX com QR Code gerado automaticamente',
      icon: '💳',
      status: 'connected',
      category: 'Pagamentos'
    },
    {
      id: 'gestaoclick',
      name: 'Gestão Click (ERP)',
      description: 'Produtos, estoque, preços, ordens de serviço e vendas',
      icon: '📊',
      status: 'available',
      category: 'ERP'
    },
    {
      id: 'blump',
      name: 'Blump (Oficinas)',
      description: 'Status de equipamentos em reparo e notificações automáticas',
      icon: '🔧',
      status: 'available',
      category: 'Serviços'
    },
    {
      id: 'openai',
      name: 'OpenAI (ChatGPT)',
      description: 'Inteligência artificial avançada para conversas naturais',
      icon: '🧠',
      status: 'connected',
      category: 'IA'
    },
    {
      id: 'gemini',
      name: 'Google Gemini',
      description: 'IA do Google para respostas rápidas e precisas',
      icon: '✨',
      status: 'available',
      category: 'IA'
    },
    {
      id: 'elevenlabs',
      name: 'ElevenLabs',
      description: 'Clonagem de voz e síntese de fala natural',
      icon: '🎙️',
      status: 'available',
      category: 'Voz'
    },
    {
      id: 'webhook',
      name: 'Webhooks',
      description: 'Integração personalizada via webhooks HTTP',
      icon: '🔗',
      status: 'available',
      category: 'Desenvolvedor'
    },
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'connected':
        return <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Conectado</span>;
      case 'available':
        return <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">Disponível</span>;
      case 'coming':
        return <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded-full">Em breve</span>;
      default:
        return null;
    }
  };

  const categories = ['Todas', 'E-commerce', 'Pagamentos', 'ERP', 'Serviços', 'IA', 'Voz', 'Desenvolvedor'];
  const [activeCategory, setActiveCategory] = useState('Todas');

  const filteredIntegrations = activeCategory === 'Todas' 
    ? integrations 
    : integrations.filter(i => i.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Integrações</h1>
          <p className="text-gray-400 text-sm">Conecte seu agente com sistemas externos</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Solicitar Integração
        </Button>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <ExternalLink className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white font-medium">Seu agente pode acessar informações em tempo real</h3>
            <p className="text-gray-400 text-sm mt-1">
              Conecte sistemas externos para que o agente de IA ofereça respostas precisas e atualizadas. 
              Contamos com diversas integrações prontas e desenvolvemos novas sob demanda.
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeCategory === category
                ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border border-transparent'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIntegrations.map((integration) => (
          <div 
            key={integration.id}
            className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5 hover:border-purple-500/30 transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#0a0a0f] rounded-xl flex items-center justify-center text-2xl">
                  {integration.icon}
                </div>
                <div>
                  <h3 className="text-white font-medium">{integration.name}</h3>
                  <p className="text-gray-500 text-xs">{integration.category}</p>
                </div>
              </div>
              {getStatusBadge(integration.status)}
            </div>
            
            <p className="text-gray-400 text-sm mb-4">{integration.description}</p>
            
            <div className="flex items-center gap-2">
              {integration.status === 'connected' ? (
                <>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    <Settings className="w-4 h-4 mr-1" /> Configurar
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700">
                  <Plus className="w-4 h-4 mr-1" /> Conectar
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Custom Integration Request */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-2">Precisa de uma Integração Específica?</h3>
            <p className="text-gray-400 text-sm mb-4">
              Realizamos integrações personalizadas com outros sistemas, sob demanda e mediante orçamento. 
              Caso precise de uma integração específica, entre em contato e solicite um orçamento.
            </p>
            <div className="flex items-center gap-3">
              <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700">
                Solicitar Orçamento de Integração
              </Button>
              <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                Ver Integrações Disponíveis
              </Button>
            </div>
            <p className="text-gray-500 text-xs mt-3 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Existe um custo adicional para integrações customizadas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integrations;
