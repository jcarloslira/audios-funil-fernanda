import React, { useState } from 'react';
import { 
  User, 
  Building, 
  Palette, 
  Lock, 
  Bell, 
  CreditCard,
  Globe,
  Key,
  Save,
  Upload,
  Eye,
  EyeOff
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [showApiKey, setShowApiKey] = useState(false);
  
  const [profile, setProfile] = useState({
    name: user?.name || 'João Silva',
    email: user?.email || 'joao@empresa.com',
    phone: '+55 81 99999-0000',
    company: 'Minha Empresa LTDA'
  });

  const [branding, setBranding] = useState({
    agencyName: 'Agente.AI - Sua Agência de AI',
    primaryColor: '#8B5CF6',
    logo: null,
    customDomain: 'meudominio.com.br'
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    newLead: true,
    newMessage: true,
    dailyReport: true
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Configurações</h1>
          <p className="text-gray-400 text-sm">Gerencie sua conta e preferências</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
          <Save className="w-4 h-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-[#12121a] border border-gray-800/50 p-1">
          <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <User className="w-4 h-4 mr-2" /> Perfil
          </TabsTrigger>
          <TabsTrigger value="branding" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <Palette className="w-4 h-4 mr-2" /> White Label
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <Lock className="w-4 h-4 mr-2" /> Segurança
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <Bell className="w-4 h-4 mr-2" /> Notificações
          </TabsTrigger>
          <TabsTrigger value="api" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <Key className="w-4 h-4 mr-2" /> API
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-400">
            <CreditCard className="w-4 h-4 mr-2" /> Faturamento
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-6">Informações Pessoais</h3>
            
            <div className="flex items-start gap-6 mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-violet-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-3xl font-bold">{profile.name.charAt(0)}</span>
              </div>
              <div>
                <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 mb-2">
                  <Upload className="w-4 h-4 mr-2" /> Alterar Foto
                </Button>
                <p className="text-gray-500 text-xs">JPG, PNG ou GIF. Máximo 2MB.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-gray-300">Nome Completo</Label>
                <Input 
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Email</Label>
                <Input 
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Telefone</Label>
                <Input 
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Empresa</Label>
                <Input 
                  value={profile.company}
                  onChange={(e) => setProfile({...profile, company: e.target.value})}
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* White Label Tab */}
        <TabsContent value="branding">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-6">Personalização White Label</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-gray-300">Nome da Agência</Label>
                <Input 
                  value={branding.agencyName}
                  onChange={(e) => setBranding({...branding, agencyName: e.target.value})}
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Domínio Personalizado</Label>
                <Input 
                  value={branding.customDomain}
                  onChange={(e) => setBranding({...branding, customDomain: e.target.value})}
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                  placeholder="seudominio.com.br"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Cor Primária</Label>
                <div className="flex items-center gap-3">
                  <Input 
                    type="color"
                    value={branding.primaryColor}
                    onChange={(e) => setBranding({...branding, primaryColor: e.target.value})}
                    className="w-12 h-12 p-1 bg-[#0a0a0f] border-gray-800 rounded-lg cursor-pointer"
                  />
                  <Input 
                    value={branding.primaryColor}
                    onChange={(e) => setBranding({...branding, primaryColor: e.target.value})}
                    className="bg-[#0a0a0f] border-gray-800 text-white flex-1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Logo da Agência</Label>
                <div className="flex items-center gap-3">
                  <div className="w-20 h-20 bg-[#0a0a0f] border border-dashed border-gray-700 rounded-lg flex items-center justify-center">
                    <Upload className="w-6 h-6 text-gray-500" />
                  </div>
                  <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    Upload Logo
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-green-400 text-sm">
                <strong>Seus clientes nunca verão "Chatbotify"</strong> - URL personalizada, logo da sua agência, 
                cores da sua marca e nome da sua empresa em todos os lugares.
              </p>
            </div>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-6">Segurança da Conta</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-gray-300">Senha Atual</Label>
                <Input 
                  type="password"
                  placeholder="••••••••"
                  className="bg-[#0a0a0f] border-gray-800 text-white max-w-md"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Nova Senha</Label>
                <Input 
                  type="password"
                  placeholder="••••••••"
                  className="bg-[#0a0a0f] border-gray-800 text-white max-w-md"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Confirmar Nova Senha</Label>
                <Input 
                  type="password"
                  placeholder="••••••••"
                  className="bg-[#0a0a0f] border-gray-800 text-white max-w-md"
                />
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-violet-600">
                Alterar Senha
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800/50">
              <h4 className="text-white font-medium mb-4">Autenticação de Dois Fatores</h4>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Autenticação 2FA</p>
                  <p className="text-gray-500 text-sm">Adicione uma camada extra de segurança</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-6">Preferências de Notificação</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Notificações por Email</p>
                  <p className="text-gray-500 text-sm">Receba atualizações no seu email</p>
                </div>
                <Switch checked={notifications.email} onCheckedChange={(v) => setNotifications({...notifications, email: v})} />
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Notificações Push</p>
                  <p className="text-gray-500 text-sm">Notificações no navegador</p>
                </div>
                <Switch checked={notifications.push} onCheckedChange={(v) => setNotifications({...notifications, push: v})} />
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Novo Lead</p>
                  <p className="text-gray-500 text-sm">Quando um novo lead chegar</p>
                </div>
                <Switch checked={notifications.newLead} onCheckedChange={(v) => setNotifications({...notifications, newLead: v})} />
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Nova Mensagem</p>
                  <p className="text-gray-500 text-sm">Quando receber uma nova mensagem</p>
                </div>
                <Switch checked={notifications.newMessage} onCheckedChange={(v) => setNotifications({...notifications, newMessage: v})} />
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Relatório Diário</p>
                  <p className="text-gray-500 text-sm">Resumo diário de atividades</p>
                </div>
                <Switch checked={notifications.dailyReport} onCheckedChange={(v) => setNotifications({...notifications, dailyReport: v})} />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* API Tab */}
        <TabsContent value="api">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-6">Credenciais da API</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-gray-300">Chave da API</Label>
                <div className="flex items-center gap-3">
                  <Input 
                    type={showApiKey ? 'text' : 'password'}
                    value="sk-chatbotify-xxxxxxxxxxxxxxxxxxxx"
                    readOnly
                    className="bg-[#0a0a0f] border-gray-800 text-white font-mono"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Chave OpenAI (opcional)</Label>
                <Input 
                  type="password"
                  placeholder="sk-..."
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Chave Google Gemini (opcional)</Label>
                <Input 
                  type="password"
                  placeholder="AIza..."
                  className="bg-[#0a0a0f] border-gray-800 text-white"
                />
              </div>

              <Button className="bg-gradient-to-r from-purple-600 to-violet-600">
                Gerar Nova Chave
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing">
          <div className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-6">Faturamento e Assinatura</h3>
            
            <div className="bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-400 text-sm">Plano Atual</p>
                  <p className="text-2xl font-bold text-white">Módulo CRM + Agente IA</p>
                  <p className="text-gray-400 text-sm mt-1">R$ 79,98/mês por conta WhatsApp</p>
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-violet-600">
                  Gerenciar Plano
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Módulo CRM White Label</p>
                  <p className="text-gray-500 text-sm">R$ 39,99/mês</p>
                </div>
                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Ativo</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Módulo Agente IA</p>
                  <p className="text-gray-500 text-sm">R$ 39,99/mês</p>
                </div>
                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Ativo</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                <div>
                  <p className="text-white">Módulo Agendamentos</p>
                  <p className="text-gray-500 text-sm">R$ 29,99/mês</p>
                </div>
                <Button variant="outline" size="sm" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                  Adicionar
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
