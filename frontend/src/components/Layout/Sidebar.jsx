import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Megaphone, 
  Calendar, 
  Settings, 
  LogOut,
  Bot,
  BarChart3,
  Kanban,
  ChevronLeft,
  ChevronRight,
  Plug
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockWhatsAppAccount } from '../../data/mock';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/pipeline', icon: Kanban, label: 'Pipeline' },
    { path: '/chat', icon: MessageSquare, label: 'Chat' },
    { path: '/contacts', icon: Users, label: 'Contatos' },
    { path: '/campaigns', icon: Megaphone, label: 'Campanhas' },
    { path: '/schedules', icon: Calendar, label: 'Agendamentos' },
    { path: '/ai-agent', icon: Bot, label: 'Agente IA' },
    { path: '/reports', icon: BarChart3, label: 'Relatórios' },
    { path: '/integrations', icon: Plug, label: 'Integrações' },
    { path: '/settings', icon: Settings, label: 'Configurações' },
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-[#0d0d14] border-r border-gray-800/50 flex flex-col transition-all duration-300 z-50 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-gray-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-white font-bold text-lg">Chatbotify</h1>
              <p className="text-gray-500 text-xs">CRM + IA</p>
            </div>
          )}
        </div>
      </div>

      {/* WhatsApp Account Status */}
      {!collapsed && (
        <div className="p-4 border-b border-gray-800/50">
          <div className="bg-[#14141f] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-gray-400">Sua Conta do WhatsApp</span>
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">Ativo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center">
                <span className="text-cyan-400 text-sm font-medium">T</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">{mockWhatsAppAccount.name}</p>
                <p className="text-gray-500 text-xs">{mockWhatsAppAccount.phone}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="text-center">
                <p className="text-white font-semibold text-sm">{mockWhatsAppAccount.messages.toLocaleString()}</p>
                <p className="text-gray-500 text-xs">Mensagens</p>
              </div>
              <div className="text-center">
                <p className="text-white font-semibold text-sm">{mockWhatsAppAccount.availability}%</p>
                <p className="text-gray-500 text-xs">Disponibilidade</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400">Progresso da configuração</span>
                <span className="text-cyan-400">{mockWhatsAppAccount.configProgress}%</span>
              </div>
              <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                  style={{ width: `${mockWhatsAppAccount.configProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600/20 to-violet-600/20 text-white border border-purple-500/30'
                      : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Section */}
      <div className="p-3 border-t border-gray-800/50">
        {!collapsed && user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user.name}</p>
              <p className="text-gray-500 text-xs truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm">Sair</span>}
        </button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-[#14141f] border border-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
};

export default Sidebar;
