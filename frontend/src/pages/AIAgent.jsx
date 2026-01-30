import React, { useState } from 'react';
import { 
  Bot, 
  MessageSquare, 
  Settings, 
  Zap, 
  FileText, 
  Upload,
  Save,
  Play,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Mic
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';

const AIAgent = () => {
  const [isActive, setIsActive] = useState(true);
  const [prompt, setPrompt] = useState(`Você é um assistente virtual inteligente da empresa [NOME_EMPRESA]. Seu objetivo é ajudar clientes com:

1. Informações sobre produtos e serviços
2. Agendamento de consultas e reuniões
3. Suporte ao cliente
4. Qualificação de leads

Sempre seja cordial, profissional e objetivo nas respostas. Se não souber algo, encaminhe para um atendente humano.`);

  const [documents, setDocuments] = useState([
    { id: '1', name: 'catalogo-produtos.pdf', size: '2.4 MB', status: 'processed' },
    { id: '2', name: 'faq-atendimento.pdf', size: '1.1 MB', status: 'processed' },
    { id: '3', name: 'politica-precos.docx', size: '456 KB', status: 'processing' },
  ]);

  const [testMessages, setTestMessages] = useState([
    { sender: 'user', text: 'Olá! Quais são os planos disponíveis?' },
    { sender: 'bot', text: 'Olá! Temos três planos disponíveis:\n\n1. **Básico** - R$ 29,99/mês\n2. **Profissional** - R$ 59,99/mês\n3. **Enterprise** - R$ 149,99/mês\n\nPosso detalhar algum deles para você?' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Agente IA</h1>
          <p className="text-gray-400 text-sm">Configure e gerencie seu assistente virtual inteligente</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 bg-[#12121a] border border-gray-800/50 rounded-lg">
            <span className="text-gray-400 text-sm">Status do Agente</span>
            <Switch 
              checked={isActive} 
              onCheckedChange={setIsActive}
            />
            <span className={`text-sm font-medium ${isActive ? 'text-green-400' : 'text-gray-500'}`}>
              {isActive ? 'Ativo' : 'Inativo'}
            </span>
          </div>
          <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
            <Save className="w-4 h-4 mr-2" />
            Salvar Alterações
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Conversas Hoje</p>
              <p className="text-xl font-bold text-white">127</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Taxa de Resolução</p>
              <p className="text-xl font-bold text-white">89%</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Tempo Médio</p>
              <p className="text-xl font-bold text-white">0.8s</p>
            </div>
          </div>
        </div>
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs">Documentos</p>
              <p className="text-xl font-bold text-white">{documents.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prompt Editor */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Editor de Prompt</h3>
              <p className="text-gray-500 text-xs">Configure o comportamento do seu agente</p>
            </div>
          </div>
          
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="bg-[#0a0a0f] border-gray-800 text-white min-h-[300px] font-mono text-sm"
            placeholder="Digite o prompt do seu agente..."
          />

          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5" />
              <div className="text-sm">
                <p className="text-yellow-400 font-medium">É necessário informar sua credencial OpenAI ou Google Gemini</p>
                <p className="text-gray-400 text-xs mt-1">Para utilizar o agente de IA, configure suas credenciais nas configurações.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Test Panel */}
        <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Play className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Teste do Agente</h3>
                <p className="text-gray-500 text-xs">Simule conversas com seu agente</p>
              </div>
            </div>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Online</span>
          </div>

          <div className="flex-1 bg-[#0a0a0f] rounded-lg p-4 mb-4 min-h-[250px] overflow-y-auto space-y-3">
            {testMessages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-br-md'
                    : 'bg-[#1a1a24] text-gray-200 rounded-bl-md'
                }`}>
                  <p className="text-sm whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Input 
              placeholder="Digite uma mensagem de teste..."
              className="bg-[#0a0a0f] border-gray-800 text-white"
            />
            <Button className="bg-gradient-to-r from-purple-600 to-violet-600">
              Enviar
            </Button>
          </div>
        </div>
      </div>

      {/* Knowledge Base */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Base de Conhecimento</h3>
              <p className="text-gray-500 text-xs">Documentos que o agente usa para responder</p>
            </div>
          </div>
          <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
            <Upload className="w-4 h-4 mr-2" />
            Upload Documento
          </Button>
        </div>

        <div className="space-y-3">
          {documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg border border-gray-800/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-medium">{doc.name}</p>
                  <p className="text-gray-500 text-xs">{doc.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {doc.status === 'processed' ? (
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Processado
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Processando
                  </span>
                )}
                <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Voice Cloning */}
      <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Clonagem de Voz</h3>
            <p className="text-gray-500 text-xs">Configure voz personalizada com ElevenLabs</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm">Configure a clonagem de voz para que seu agente responda com áudio personalizado usando a tecnologia ElevenLabs.</p>
        <Button variant="outline" className="mt-4 bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
          <Settings className="w-4 h-4 mr-2" />
          Configurar Voz
        </Button>
      </div>
    </div>
  );
};

export default AIAgent;
