import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, ArrowRight, CheckCircle2, Zap, Shield, Users, MessageSquare, Calendar, BarChart3 } from 'lucide-react';
import { Button } from '../components/ui/button';

const LandingPage = () => {
  const features = [
    { icon: MessageSquare, title: 'Chat Inteligente', description: 'Atendimento automático 24/7 com IA avançada' },
    { icon: Users, title: 'CRM Completo', description: 'Gerencie leads com Kanban inteligente' },
    { icon: Zap, title: 'Disparos em Massa', description: 'Alcance milhares de clientes instantâneamente' },
    { icon: Calendar, title: 'Agendamentos', description: 'Sistema automático de marcação de horários' },
    { icon: BarChart3, title: 'Relatórios', description: 'Analytics completo para tomada de decisões' },
    { icon: Shield, title: 'White Label', description: 'Sua marca, nossa tecnologia' },
  ];

  const testimonials = [
    { name: 'João Germano', company: 'Armazém Germano', text: 'Aumentamos nossa taxa de conversão em 37% depois que implementamos o assistente virtual.' },
    { name: 'Willams Nascimento', company: 'Wcell', text: 'Com a campanha de disparo em massa, conseguimos triplicar o alcance da nossa coleção de verão.' },
    { name: 'José Paulo', company: 'Bike House', text: 'Reduzimos o tempo de resposta em 80% e conseguimos atender muito mais clientes.' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-white font-bold text-xl">Chatbotify</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" className="text-gray-300 hover:text-white">
                Fazer Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700">
                Começar Grátis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm mb-8">
            <Zap className="w-4 h-4" />
            Impulsionado por Inteligência Artificial Avançada
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Revenda CRM e Agentes AI<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              White-Label
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Ofereça um CRM e Assistente Virtual White-Label 24/7, totalmente customizável, 
            que captura leads, responde perguntas e acelera as vendas dos seus clientes—tudo sob sua marca.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-lg px-8">
                Conhecer solução <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Nossos recursos</h2>
            <p className="text-gray-400">Ideal para Agências de AI</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '98%', label: 'Satisfação dos clientes' },
              { value: '+65%', label: 'Aumento em conversões' },
              { value: '-70%', label: 'Redução no tempo de resposta' },
              { value: '24/7', label: 'Disponibilidade de atendimento' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                  {stat.value}
                </p>
                <p className="text-gray-400 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">O que nossos clientes estão dizendo</h2>
            <p className="text-gray-400">Depoimentos reais de empresas que transformaram seu atendimento</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-[#12121a] border border-gray-800/50 rounded-xl p-6">
                <p className="text-gray-300 mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-gray-500 text-sm">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Sistema Modular por Conta WhatsApp</h2>
            <p className="text-gray-400">Escolha os Módulos que Precisa</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'MÓDULO CRM WHITE LABEL', price: 'R$ 39,99', features: ['Pipelines Ilimitados', 'Kanban Inteligente', 'Chat Multi Usuários', 'Relatórios Detalhados'] },
              { name: 'MÓDULO AGENTE IA', price: 'R$ 39,99', features: ['Conversas Ilimitadas', 'Disparos em Massa', 'Domínio Personalizado', 'Painel White Label'], popular: true },
              { name: 'MÓDULO AGENDAMENTOS', price: 'R$ 29,99', features: ['Profissionais Ilimitados', 'Página Pública', 'Lembretes Automáticos', 'Templates'] },
            ].map((plan, index) => (
              <div key={index} className={`bg-[#12121a] border rounded-xl p-6 relative ${
                plan.popular ? 'border-purple-500' : 'border-gray-800/50'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-600 text-white text-xs rounded-full">
                    Mais Popular
                  </div>
                )}
                <h3 className="text-white font-semibold text-lg mb-2">{plan.name}</h3>
                <p className="text-3xl font-bold text-white mb-1">{plan.price}</p>
                <p className="text-gray-500 text-sm mb-6">/mês por conta WhatsApp</p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-violet-600' 
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}>
                  Adicionar Módulo
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-purple-900/20 to-violet-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Revolucione seu atendimento hoje
          </h2>
          <p className="text-gray-400 mb-8">Comece grátis em minutos</p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Link to="/signup">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700">
                Começar Gratuitamente
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="bg-transparent border-gray-700 text-white hover:bg-gray-800">
                Fazer Login
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '500+', label: 'Empresas ativas' },
              { value: '2M+', label: 'Mensagens/mês' },
              { value: '+40%', label: 'Conversão média' },
              { value: '24/7', label: 'Disponibilidade' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-white font-bold text-xl">Chatbotify</span>
            </div>
            <p className="text-gray-500 text-sm">© 2025 Chatbotify. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
