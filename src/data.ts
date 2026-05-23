import { Project, Service, Testimonial, Differential, BudgetConfig } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "sistemas",
    title: "Sistemas Web Customizados",
    description: "Plataformas sob medida para organizar, automatizar e gerenciar a operação do seu negócio em um só lugar.",
    iconName: "Globe",
    features: ["Acesso fácil de qualquer lugar", "Sistemas modernos e rápidos", "Painéis Administrativos intuitivos", "Segurança total dos seus dados de vendas"]
  },
  {
    id: "mobile",
    title: "Aplicativos para Celular",
    description: "Aplicativos modernos e práticos instalados na tela dos seus clientes, fáceis de usar e com excelente visual.",
    iconName: "Smartphone",
    features: ["Funcionamento rápido no celular", "Avisos importantes na tela do cliente", "Acesso seguro por biometria", "Colocamos seu aplicativo nas lojas de apps"]
  },
  {
    id: "sites",
    title: "Sites Institucionais e Landing Pages",
    description: "Presença digital elegante e moderna que valoriza a sua marca e atrai novos interessados no seu produto.",
    iconName: "Sparkles",
    features: ["Visual exclusivo e atraente", "Carregamento instantâneo sem lentidão", "Funciona perfeitamente em celulares e computadores", "Textos planejados para convencer seus clientes"]
  },
  {
    id: "dashboards",
    title: "Dashboards e Relatórios",
    description: "Visualização simples de gráficos importantes para você entender o rumo do seu negócio de forma clara.",
    iconName: "BarChart3",
    features: ["Gráficos bonitos em tempo real", "Geração de relatórios em PDF com um clique", "Substituição completa de planilhas lentas", "Sinalizadores de metas concluídas"]
  },
  {
    id: "automacoes",
    title: "Automações e Processos",
    description: "Elimine tarefas manuais repetitivas colocando robozinhos para fazer o trabalho chato do dia a dia por você.",
    iconName: "Zap",
    features: ["Disparo automático de mensagens", "Integração direta entre diferentes sistemas", "Busca automatizada de informações públicas", "Integração inteligente com inteligência artificial"]
  },
  {
    id: "apis",
    title: "Sistemas de Cobrança e Integrações",
    description: "Unificação dos seus diferentes sistemas para conversarem entre si sem erros humanos.",
    iconName: "Cpu",
    features: ["Recebimento automático por PIX e boletos", "Conexão direta com sistemas de parceiros", "Estabilidade total sem perigo de quedas de sistema", "Proteção extrema para transações financeiras"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "restaurante",
    name: "GastroGest",
    category: "Sistema de Pedidos & Gestão",
    description: "Plataforma integrada com pedidos em tempo real via QR-Code direto da mesa e painel simples para os atendentes.",
    fullDescription: "O GastroGest é um sistema que modernizou franquias gastronômicas. Equipado com pedidos rápidos pelo celular, comunicação automática com as telas da cozinha e relatórios de vendas atualizados na hora de forma visual e amigável.",
    technologies: ["Painel Web do Gestor", "Sistema Mobile para Clientes", "Gestão Inteligente de Pedidos"],
    metrics: [
      { label: "Giro de Mesas", value: "+38%" },
      { label: "Desperdício Estimado", value: "-22%" },
      { label: "Pedidos Automatizados", value: "3.2M+" }
    ],
    mockupType: "dashboard",
    primaryColor: "indigo",
    features: [
      "Visualização de pedidos na cozinha de forma direta",
      "Cardápio interativo acessado pela câmera do celular",
      "Cobrança direta com baixa automática de pagamentos",
      "Sugestões fáceis no cardápio para aumentar a venda"
    ]
  },
  {
    id: "academia",
    name: "FitPulse App",
    category: "Aplicativo para Celular",
    description: "Aplicativo prático para alunos de academias, com rotinas de treinos ilustradas, progresso e chat direto com personal.",
    fullDescription: "O FitPulse é um aplicativo completo para celular. Projetado para marcar a evolução de alunos de forma altamente visual e motivadora. Ele exibe treinos detalhados e permite o envio de mensagens e vídeos rápidos de orientação.",
    technologies: ["Aplicativo para Celular", "Interface de Alta Velocidade", "Mensagens Instantâneas"],
    metrics: [
      { label: "Fidelidade de Alunos", value: "+46%" },
      { label: "Avaliação nas Lojas", value: "4.9⭐" },
      { label: "Atividades Concluídas", value: "12M+" }
    ],
    mockupType: "phone",
    primaryColor: "blue",
    features: [
      "Visualização simples de treinos do dia",
      "Gráficos coloridos de peso e gordura corporal",
      "Lembretes e avisos diários no celular",
      "Acompanhamento direto do crescimento dos limites"
    ]
  },
  {
    id: "financeira",
    name: "Altum Finance",
    category: "Plataforma de Gestão Financeira",
    description: "Painel financeiro simplificado para controle de faturamentos, fluxo de caixa unificado e segurança avançada.",
    fullDescription: "O Altum Finance ajuda empresas que precisam organizar suas faturas, entradas de caixa e relatórios mensais em uma tela organizada e fácil de operar, com alto nível de segurança contra fraudes.",
    technologies: ["Portal Financeiro Web", "Painel de Fluxo de Caixa", "Criptografia de Dados Completa"],
    metrics: [
      { label: "Controle Operacional", value: "Completo" },
      { label: "Tempo de Fechamento", value: "< 2 min" },
      { label: "Segurança de Dados", value: "Máxima" }
    ],
    mockupType: "browser",
    primaryColor: "teal",
    features: [
      "Integração automática com extratos bancários",
      "Previsões visuais das despesas e faturas futuras",
      "Relatórios financeiros prontos para impressão em PDF",
      "Controles de acessos diferentes para sócios e colaboradores"
    ]
  },
  {
    id: "empresarial",
    name: "CortexBI Portal",
    category: "Painéis & Gráficos Inteligentes",
    description: "Central inteligente que une seus dados de vendas, estoque e equipe em um painel simples e sem planilhas confusas.",
    fullDescription: "O CortexBI reúne faturamentos acumulados do seu negócio e o estoque ideal em apenas uma tela. Você consegue ver de forma imediata o que precisa ser reposicionado ou comprado.",
    technologies: ["Dashboard Unificado", "Conectores de Planilhas", "Alertas no WhatsApp"],
    metrics: [
      { label: "Velocidade das Telas", value: "Instantânea" },
      { label: "Estabilidade do Sistema", value: "100%" },
      { label: "Visualização Rápida", value: "Prática" }
    ],
    mockupType: "dashboard",
    primaryColor: "violet",
    features: [
      "Disposição dos blocos na tela do seu jeito",
      "Visualização instantânea de lucros diários",
      "Possibilidade de importar planilhas antigas de forma rápida",
      "Aviso de metas alcançadas direto no celular dos sócios"
    ]
  }
];

export const DIFFERENTIALS_DATA: Differential[] = [
  {
    title: "Velocidade Máxima",
    description: "Nossos sistemas e sites carregam em menos de 1 segundo, garantindo velocidade máxima nos testes de velocidade reais no celular e computador.",
    iconName: "Zap"
  },
  {
    title: "Design Moderno & Intuitivo",
    description: "Criamos interfaces exclusivas e refinadas inspiradas no padrão de aplicativos modernos que são fáceis e gostosos de usar.",
    iconName: "Palette"
  },
  {
    title: "Segurança de Ponta",
    description: "Implementamos proteção de dados moderna, conformidade com as leis e barreiras que mantêm as informações do seu negócio sempre seguras.",
    iconName: "ShieldCheck"
  },
  {
    title: "Estabilidade Garantida",
    description: "Seu sistema é construído de forma moderna para suportar dezenas de milhares de acessos ao mesmo tempo, sem apresentar nenhuma lentidão ou travamentos.",
    iconName: "TrendingUp"
  },
  {
    title: "Parceria e Suporte Ágil",
    description: "Atendimento direto com os desenvolvedores responsáveis pela sua tecnologia por meio de WhatsApp dedicado, sem robôs chatos.",
    iconName: "BarChart"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Renato Albuquerque",
    role: "CEO",
    company: "Grupo GastroNacional",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    text: "A Nexus desenvolveu nosso sistema ERP GastroGest. Ganhamos uma agilidade incrível no salão de vendas e os pedidos via QR code caíram no gosto do cliente. O retorno financeiro foi muito acima do esperado.",
    rating: 5
  },
  {
    id: "t2",
    name: "Mariana Lemos",
    role: "Diretora de Operações",
    company: "Vitta Academy",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    text: "O aplicativo FitPulse transformou radicalmente o relacionamento com nossos alunos de personal trainer. O visual é impecável e as animações dão um tom premium formidável na experiência do app.",
    rating: 5
  },
  {
    id: "t3",
    name: "Henrique Castilho",
    role: "CFO",
    company: "Altum Capital",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    text: "Estávamos procurando um time capaz de entregar um SaaS financeiro robusto e seguro. A Nexus superou as expectativas na altíssima fidelidade dos gráficos em D3 e na velocidade do processamento dos dados.",
    rating: 5
  }
];

export const BUDGET_CONFIG: BudgetConfig = {
  serviceTypes: [
    { id: "sistemas", name: "Sistema Web Customizado", icon: "Globe", basePrice: 15000 },
    { id: "mobile", name: "Aplicativo Mobile iOS & Android", icon: "Smartphone", basePrice: 20000 },
    { id: "sites", name: "Site Institucional / Landing Page", icon: "Sparkles", basePrice: 4000 },
    { id: "dashboards", name: "Dashboard Analítico", icon: "BarChart3", basePrice: 8000 },
    { id: "automacoes", name: "Automação de Processos", icon: "Zap", basePrice: 5000 }
  ],
  complexityLevels: [
    { id: "simples", name: "Essencial (Fase Inicial / MVP)", multiplier: 1.0, description: "Funcionalidades chaves, design impecável e fluxos essenciais." },
    { id: "intermediario", name: "Intermediário (Médias Empresas)", multiplier: 1.4, description: "Mais integrações, análises detalhadas e logs completos." },
    { id: "avancado", name: "Avançado (Nível Enterprise)", multiplier: 1.8, description: "Máxima customização militar, alta redundância e multitenancy completo." }
  ],
  deadlines: [
    { id: "normal", name: "Cronograma Padrão", multiplier: 1.0, description: "Tempo ideal planejado para testes intensivos de refinação." },
    { id: "rapido", name: "Acelerar Entrega (Urgência)", multiplier: 1.25, description: "Prioridade na fila de desenvolvimento e equipe dedicada extra." }
  ],
  addons: [
    { id: "suporte", name: "Suporte Vitalício 24/7 Premium", price: 1500, description: "Mensalidade do monitoramento ativo com canal dedicado em WhatsApp." },
    { id: "inteligencia", name: "Integração Personalizada de IA", price: 4500, description: "Motores do Gemini integrados gerando resumos e chat inteligentes." },
    { id: "seo", name: "Campanha SEO Otimizada Avançada", price: 2000, description: "Mapeamento extremo de palavras-chave, copy e tags de alta conversão." }
  ]
};
