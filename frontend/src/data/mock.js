// Mock data for Chatbotify Dashboard Clone

export const mockUser = {
  id: '1',
  name: 'João Silva',
  email: 'joao@empresa.com',
  avatar: null,
  agencyName: 'Agente.AI',
  role: 'admin'
};

export const mockStats = {
  totalLeads: 10,
  hotLeads: 3,
  warmLeads: 5,
  coldLeads: 2,
  totalValue: 23439,
  averageValue: 2343.9,
  conversionRate: 30.0,
  convertedLeads: 3,
  priorityLeads: 3,
  activeLeads: 7,
  performance: 'excellent',
  messages: 1247,
  availability: 95,
  configProgress: 100
};

export const mockPipelineColumns = [
  {
    id: 'pre-qualified',
    title: 'Pré-Qualificados (IA)',
    icon: '🔥',
    leads: [
      {
        id: '1',
        name: 'Pedro Gomes',
        temperature: 'hot',
        probability: 30,
        status: 'IA Monitorando',
        value: 2990,
        phone: '81999990001',
        conversations: 5,
        triggers: 2,
        remarket: 0,
        automations: 3
      },
      {
        id: '2',
        name: 'Fernanda Alves',
        temperature: 'warm',
        probability: 65,
        status: 'IA Monitorando',
        value: 1500,
        phone: '81999990002',
        conversations: 8,
        triggers: 4,
        remarket: 1,
        automations: 2
      },
      {
        id: '3',
        name: 'Lucas Pereira',
        temperature: 'cold',
        probability: 90,
        status: 'IA Monitorando',
        value: 3200,
        phone: '81999990003',
        conversations: 3,
        triggers: 1,
        remarket: 0,
        automations: 1
      }
    ]
  },
  {
    id: 'initial-contact',
    title: 'Contato Inicial',
    totalValue: 5489,
    leads: [
      {
        id: '4',
        name: 'Christoffer Rheitmann',
        temperature: 'warm',
        priority: 'medium',
        status: 'Novo lead, aguardando contato',
        value: 4990,
        phone: '81999990003',
        conversations: 8,
        triggers: 3,
        remarket: 0,
        automations: 5,
        date: 'Hoje'
      },
      {
        id: '5',
        name: 'Vitória',
        temperature: 'warm',
        priority: 'medium',
        status: 'Lead morno, respondeu pesquisa',
        value: 499,
        phone: '81999990004',
        conversations: 10,
        triggers: 6,
        remarket: 1,
        automations: 4,
        date: 'Hoje'
      }
    ]
  },
  {
    id: 'negotiation',
    title: 'Negociação',
    totalValue: 6570,
    leads: [
      {
        id: '6',
        name: 'Atendimento Sul 01',
        temperature: 'warm',
        priority: 'medium',
        status: 'Aguardando resposta',
        value: 2190,
        phone: '81999990005',
        conversations: 3,
        triggers: 5,
        remarket: 0,
        automations: 3,
        date: 'Hoje'
      },
      {
        id: '7',
        name: 'Thaty Evoil',
        temperature: 'cold',
        priority: 'low',
        status: 'Lead frio, sem resposta',
        value: 1990,
        phone: '81999990006',
        conversations: 11,
        triggers: 6,
        remarket: 2,
        automations: 1,
        date: 'Hoje'
      },
      {
        id: '8',
        name: 'Geasy Brandão Junior',
        temperature: 'warm',
        priority: 'medium',
        status: 'Lead em análise',
        value: 2390,
        phone: '81999990010',
        conversations: 3,
        triggers: 2,
        remarket: 1,
        automations: 2,
        date: 'Hoje'
      }
    ]
  },
  {
    id: 'closing',
    title: 'Fechamento',
    totalValue: 4580,
    leads: [
      {
        id: '9',
        name: 'Natália Santos',
        temperature: 'hot',
        priority: 'high',
        status: 'Lead resolvido',
        value: 100,
        phone: '81999990007',
        conversations: 9,
        triggers: 6,
        remarket: 1,
        automations: 5,
        date: 'Hoje'
      },
      {
        id: '10',
        name: 'Rafael (claro)',
        temperature: 'warm',
        priority: 'medium',
        status: 'Lead resolvido',
        value: 990,
        phone: '81999990008',
        conversations: 4,
        triggers: 3,
        remarket: 0,
        automations: 3,
        date: 'Hoje'
      },
      {
        id: '11',
        name: 'Edu Santos',
        temperature: 'hot',
        priority: 'high',
        status: 'Lead resolvido',
        value: 3490,
        phone: '81999990009',
        conversations: 10,
        triggers: 6,
        remarket: 0,
        automations: 3,
        date: 'Hoje'
      }
    ]
  }
];

export const mockMessages = [
  {
    id: '1',
    sender: 'user',
    text: 'Olá! Qual sua dúvida?',
    time: '08:51'
  },
  {
    id: '2',
    sender: 'bot',
    text: 'Olá! Gostaria de saber mais sobre os planos disponíveis.',
    time: '08:52'
  },
  {
    id: '3',
    sender: 'user',
    text: 'Temos o plano básico por R$39,99/mês e o completo por R$99,99/mês.',
    time: '08:53'
  }
];

export const mockAITips = [
  'Utilize uma abordagem amigável e direta',
  'Mencione benefícios específicos do seu produto/serviço',
  'Faça perguntas abertas para entender melhor as necessidades',
  'Ofereça demonstrações práticas',
  'Mantenha o foco na resolução de problemas específicos'
];

export const mockContacts = [
  {
    id: '1',
    name: 'Pedro Gomes',
    phone: '+55 81 99999-0001',
    lastMessage: 'Obrigado pelo atendimento!',
    time: '2 min',
    unread: 2,
    avatar: null,
    status: 'online'
  },
  {
    id: '2',
    name: 'Maria Santos',
    phone: '+55 81 99999-0002',
    lastMessage: 'Quando posso agendar?',
    time: '15 min',
    unread: 0,
    avatar: null,
    status: 'offline'
  },
  {
    id: '3',
    name: 'Carlos Lima',
    phone: '+55 81 99999-0003',
    lastMessage: 'Vou verificar e retorno',
    time: '1h',
    unread: 1,
    avatar: null,
    status: 'online'
  },
  {
    id: '4',
    name: 'Ana Paula',
    phone: '+55 81 99999-0004',
    lastMessage: 'Preciso de mais informações',
    time: '3h',
    unread: 0,
    avatar: null,
    status: 'offline'
  }
];

export const mockCampaigns = [
  {
    id: '1',
    name: 'Promoção de Verão',
    status: 'active',
    sent: 1458,
    delivered: 1094,
    read: 873,
    progress: 75
  },
  {
    id: '2',
    name: 'Reativação Clientes',
    status: 'completed',
    sent: 500,
    delivered: 480,
    read: 320,
    progress: 100
  }
];

export const mockSchedules = [
  {
    id: '1',
    client: 'João Mendes',
    service: 'Consulta',
    date: '2025-01-30',
    time: '14:30',
    status: 'confirmed'
  },
  {
    id: '2',
    client: 'Paula Reis',
    service: 'Corte de Cabelo',
    date: '2025-01-30',
    time: '16:00',
    status: 'pending'
  },
  {
    id: '3',
    client: 'Roberto Silva',
    service: 'Avaliação',
    date: '2025-01-31',
    time: '10:00',
    status: 'confirmed'
  }
];

export const mockWhatsAppAccount = {
  name: 'Tamarineira_chat',
  phone: '+55 (81) 98714-7977',
  status: 'active',
  messages: 1247,
  availability: 95,
  configProgress: 100
};
