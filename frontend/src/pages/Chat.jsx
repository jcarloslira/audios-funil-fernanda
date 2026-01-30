import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Send, 
  Smile, 
  Paperclip, 
  MoreVertical, 
  Phone, 
  Video, 
  Bot,
  Clock,
  CheckCheck,
  Image,
  Mic
} from 'lucide-react';
import { mockContacts, mockMessages, mockAITips } from '../data/mock';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

const Chat = () => {
  const [selectedContact, setSelectedContact] = useState(mockContacts[0]);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', sender: 'contact', text: 'Olá! Gostaria de saber mais sobre os planos.', time: '08:51' },
    { id: '2', sender: 'user', text: 'Olá! Claro, temos o plano básico por R$39,99/mês e o completo por R$99,99/mês.', time: '08:52' },
    { id: '3', sender: 'contact', text: 'O plano completo inclui disparos em massa?', time: '08:53' },
    { id: '4', sender: 'user', text: 'Sim! O plano completo inclui disparos em massa ilimitados, agente IA e CRM white label.', time: '08:54' },
    { id: '5', sender: 'contact', text: 'Perfeito! Como faço para contratar?', time: '08:55' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: message,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setMessage('');
  };

  return (
    <div className="h-[calc(100vh-48px)] flex gap-4">
      {/* Contacts List */}
      <div className="w-80 bg-[#12121a] border border-gray-800/50 rounded-xl flex flex-col">
        <div className="p-4 border-b border-gray-800/50">
          <h2 className="text-white font-semibold mb-3">Conversas</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input 
              placeholder="Buscar contato..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-[#0a0a0f] border-gray-800 text-white placeholder:text-gray-500 h-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {mockContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className={`flex items-center gap-3 p-4 cursor-pointer transition-all duration-200 border-b border-gray-800/30 ${
                selectedContact?.id === contact.id 
                  ? 'bg-purple-600/10 border-l-2 border-l-purple-500' 
                  : 'hover:bg-gray-800/30'
              }`}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">{contact.name.charAt(0)}</span>
                </div>
                {contact.status === 'online' && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#12121a]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-white font-medium text-sm truncate">{contact.name}</p>
                  <span className="text-gray-500 text-xs">{contact.time}</span>
                </div>
                <p className="text-gray-400 text-xs truncate">{contact.lastMessage}</p>
              </div>
              {contact.unread > 0 && (
                <span className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs">
                  {contact.unread}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-[#12121a] border border-gray-800/50 rounded-xl flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">{selectedContact?.name.charAt(0)}</span>
              </div>
              {selectedContact?.status === 'online' && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#12121a]" />
              )}
            </div>
            <div>
              <p className="text-white font-medium">{selectedContact?.name}</p>
              <p className="text-green-400 text-xs">
                {selectedContact?.status === 'online' ? 'Online' : 'Último acesso há ' + selectedContact?.time}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-br-md'
                    : 'bg-[#1a1a24] text-gray-200 rounded-bl-md'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <div className={`flex items-center gap-1 mt-1 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                  <span className="text-xs opacity-60">{msg.time}</span>
                  {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-blue-300" />}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-800/50">
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <Smile className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <Image className="w-5 h-5" />
            </button>
            <div className="flex-1 relative">
              <Input
                placeholder="Digite uma mensagem..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="bg-[#0a0a0f] border-gray-800 text-white placeholder:text-gray-500 pr-10"
              />
            </div>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            <Button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 px-4"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* AI Assistant Panel */}
      <div className="w-72 bg-[#12121a] border border-gray-800/50 rounded-xl flex flex-col">
        <div className="p-4 border-b border-gray-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">Assistente IA</p>
              <p className="text-green-400 text-xs">Online</p>
            </div>
          </div>
        </div>

        <div className="p-4 flex-1">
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
              <div key={index} className="flex items-start gap-2 text-sm p-2 bg-[#0a0a0f] rounded-lg">
                <span className="text-purple-400 mt-0.5">•</span>
                <span className="text-gray-300 text-xs">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-gray-800/50">
          <p className="text-gray-500 text-xs text-center">Análise baseada no histórico</p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
