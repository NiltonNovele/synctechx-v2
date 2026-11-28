/* SyncTechX Signal Noir: asymmetric editorial landing page, navy field, ivory surfaces, chartreuse signals, bilingual PT-PT/EN-GB. */
import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  Radar,
  Wrench,
  LockKeyhole,
  Activity,
  MapPin,
  Mail,
  Linkedin,
  ArrowRight,
  Workflow,
  Monitor,
  Smartphone,
  Bot
} from 'lucide-react';
import { toast } from 'sonner';

const heroImage = '/hero.webp';
const operatingImage = '/diagrama.webp';
const layersImage = '/layers.webp';
const evidenceImage = '/evidence.webp';
const opsImage = '/walk.webp';
const networkImage = '/mapa.webp';
const markImage = '/logo-w.png';

const formspreeEndpoint = 'https://formspree.io/f/mjybakjl';

type Locale = 'pt' | 'en';

const copy = {
  pt: {
    nav: {
      method: 'Método',
      capabilities: 'Serviços',
      perspective: 'Sobre',
      contact: 'Falar connosco',
      menu: 'Menu'
    },

    hero: {
      kicker: 'SOFTWARE & TECNOLOGIA • MOÇAMBIQUE',
      title: 'Software, segurança e IA que fazem o seu negócio avançar.',
      body: 'A SyncTechX desenvolve software, protege sistemas com cibersegurança e integra automação e inteligência artificial — para que a tecnologia resolva problemas reais da sua operação.',
      primary: 'Pedir uma proposta',
      secondary: 'Conhecer o método'
    },

    metrics: [
      {
        value: '01',
        label: 'ponto de partida',
        text: 'Uma conversa de descoberta para compreender o seu negócio e definir o âmbito certo.'
      },
      {
        value: '03',
        label: 'áreas de especialidade',
        text: 'Desenvolvimento de software, cibersegurança e automação com IA, num só parceiro tecnológico.'
      },
      {
        value: '∞',
        label: 'evolução contínua',
        text: 'Da primeira versão ao suporte: as soluções crescem com a sua organização.'
      }
    ],

    signal: {
      kicker: 'A LÓGICA DE TRABALHO',
      title: 'Não entregamos apenas código. Entregamos soluções seguras e inteligentes que funcionam na operação.',
      body: 'Percebemos o problema, desenhamos a solução, construímos, testamos e colocamos em produção, e acompanhamos a sua evolução — com segurança desde o primeiro dia e automação onde acrescenta valor.',
      cta: 'Explorar a abordagem'
    },

    problem: {
      kicker: 'O QUE ESTÁ EM JOGO',
      title: 'A tecnologia só cria valor quando se ajusta à forma como trabalha.',
      intro: 'Software genérico que obriga a mudar processos, vulnerabilidades que ninguém testou e tarefas repetitivas feitas à mão. O resultado é perda de tempo, de dinheiro e de confiança.',
      cards: [
        {
          title: 'Software que não encaixa',
          text: 'Ferramentas genéricas que forçam a organização a adaptar-se, e não o contrário.'
        },
        {
          title: 'Riscos por descobrir',
          text: 'Falhas em aplicações e redes que muitas vezes só se descobrem depois de um incidente.'
        },
        {
          title: 'Trabalho manual',
          text: 'Tarefas repetitivas, dados duplicados e sistemas que não comunicam entre si.'
        }
      ]
    },

    method: {
      kicker: 'O CICLO SYNCTECHX',
      title: 'Da ideia à solução em produção.',
      steps: [
        {
          n: '01',
          title: 'Descobrir',
          text: 'Compreender o negócio, os utilizadores, as restrições e os resultados que a solução deve alcançar.'
        },
        {
          n: '02',
          title: 'Desenhar',
          text: 'Definir arquitetura, experiência de utilização e prioridades num plano claro e executável.'
        },
        {
          n: '03',
          title: 'Construir',
          text: 'Desenvolver, integrar, automatizar e testar, com boas práticas de engenharia e segurança desde o início.'
        },
        {
          n: '04',
          title: 'Entregar & evoluir',
          text: 'Colocar em produção, formar as equipas, monitorizar e melhorar de forma contínua.'
        }
      ]
    },

    capabilities: {
      kicker: 'O QUE FAZEMOS',
      title: 'Software, cibersegurança e automação com IA sob o mesmo teto.',
      body: 'Cada projeto começa por uma conversa de descoberta. A partir daí, combinamos as três áreas conforme o que faz sentido para o seu contexto — sem complicar o que pode ser simples.',
      items: [
        {
          icon: Smartphone,
          title: 'Aplicações Web & Mobile',
          text: 'Aplicações web, websites, e-commerce e apps para Android e iOS, rápidas, seguras e responsivas.'
        },
        {
          icon: ShieldCheck,
          title: 'Cibersegurança',
          text: 'Análise e avaliação de vulnerabilidades, hardening, remediação e segurança de rede e cloud.'
        },
        {
          icon: Workflow,
          title: 'Automação de Processos',
          text: 'Fluxos automatizados e integrações entre APIs, pagamentos, ERP e os sistemas que já utiliza.'
        },
        {
          icon: Monitor,
          title: 'Desktop & Plataformas',
          text: 'Aplicações desktop, sistemas de gestão, portais, dashboards e plataformas feitas à medida.'
        },
        {
          icon: Radar,
          title: 'Testes de Intrusão',
          text: 'Pentesting autorizado a aplicações web e mobile, APIs e redes, com relatório e recomendações.'
        },
        {
          icon: Bot,
          title: 'Integração de IA & Otimização',
          text: 'Assistentes, chatbots e funcionalidades de IA integradas nos seus sistemas, e otimização de processos e desempenho.'
        }
      ]
    },

    report: {
      kicker: 'O QUE ENTREGAMOS',
      title: 'Soluções prontas para o dia seguinte.',
      body: 'Cada entrega, seja uma aplicação, uma avaliação de segurança ou uma automação, é pensada para ser usada. A direção vê resultados, a equipa recebe o que precisa para operar, e o trabalho fica documentado.',
      list: [
        'Software testado e implementado em produção',
        'Código-fonte e documentação técnica',
        'Relatórios de segurança com riscos priorizados e plano de remediação',
        'Automações e integrações de IA ligadas aos seus sistemas',
        'Formação, suporte e evolução contínua'
      ],
      cta: 'Pedir uma proposta'
    },

    regional: {
      kicker: 'CONHECIMENTO LOCAL, PADRÃO REGIONAL',
      title: 'Tecnologia feita em Maputo, para quem precisa de resultados.',
      body: 'A SyncTechX nasce perto das organizações que serve: empresas em crescimento, instituições, equipas distribuídas e negócios que precisam de tecnologia prática. Combinamos rigor técnico internacional com contexto local, para que a solução funcione na realidade de Moçambique.',
      location: 'Maputo, Moçambique',
      note: 'Disponível para projetos em Moçambique e na região.'
    },

    faq: {
      kicker: 'PERGUNTAS FREQUENTES',
      title: 'Antes de começarmos, alinhamos o essencial.',
      items: [
        {
          q: 'Que tipo de software desenvolvem?',
          a: 'Aplicações web, mobile e desktop e qualquer tipo de plataforma à medida: sistemas de gestão, portais, e-commerce, dashboards, APIs e integrações com os sistemas que a sua organização já usa.'
        },
        {
          q: 'Como funcionam os testes de segurança?',
          a: 'Definimos o âmbito, analisamos e testamos os sistemas e entregamos um relatório com riscos priorizados e recomendações. Qualquer avaliação de vulnerabilidades ou teste de intrusão é realizado apenas com autorização escrita e regras de engagement acordadas.'
        },
        {
          q: 'Podem integrar IA e automação nos sistemas que já usamos?',
          a: 'Sim. Analisamos os processos e sistemas atuais, identificamos onde a automação ou a IA acrescentam valor e integramo-las, normalmente através de APIs. A viabilidade é confirmada na fase de descoberta.'
        },
        {
          q: 'Oferecem manutenção e suporte depois da entrega?',
          a: 'Sim. Após a entrega, podemos acompanhar as soluções com manutenção, monitorização, otimização e novas funcionalidades, num âmbito acordado consigo.'
        }
      ]
    },

    contact: {
      kicker: 'PRÓXIMO PASSO',
      title: 'Uma conversa de 30 minutos para começar.',
      body: 'Partilhe o contexto. Nós ajudamos a definir o primeiro âmbito, as perguntas certas e o caminho mais útil para a sua organização.',
      name: 'Nome',
      org: 'Organização',
      email: 'Email profissional',
      phone: 'Número de telefone',
      message: 'Que desafio quer resolver?',
      submit: 'Pedir uma conversa',
      privacy: 'Ao enviar, concorda com um contacto inicial sobre este pedido.'
    },

    footer: {
      line: 'Descobrir. Desenhar. Construir. Evoluir.',
      legal: '© 2026 SyncTechX. Todos os direitos reservados.'
    }
  },

  en: {
    nav: {
      method: 'Method',
      capabilities: 'Services',
      perspective: 'About',
      contact: 'Talk to us',
      menu: 'Menu'
    },

    hero: {
      kicker: 'SOFTWARE & TECHNOLOGY • MOZAMBIQUE',
      title: 'Software, security and AI that move your business forward.',
      body: 'SyncTechX develops software, protects systems with cybersecurity and integrates automation and artificial intelligence, so technology solves the real problems of your operation.',
      primary: 'Request a proposal',
      secondary: 'Explore the method'
    },

    metrics: [
      {
        value: '01',
        label: 'starting point',
        text: 'A discovery conversation to understand your business and define the right scope.'
      },
      {
        value: '03',
        label: 'areas of expertise',
        text: 'Software development, cybersecurity and AI automation, with a single technology partner.'
      },
      {
        value: '∞',
        label: 'continuous evolution',
        text: 'From the first release to ongoing support: solutions that grow with your organisation.'
      }
    ],

    signal: {
      kicker: 'HOW WE WORK',
      title: 'We do not just deliver code. We deliver secure, intelligent solutions that work in your operation.',
      body: 'We understand the problem, design the solution, build, test and deploy it, and stay with it as it evolves, with security from day one and automation where it adds value.',
      cta: 'Explore our approach'
    },

    problem: {
      kicker: 'WHAT IS AT STAKE',
      title: 'Technology only creates value when it fits the way you work.',
      intro: 'Generic software that forces you to change your processes, vulnerabilities nobody has tested and repetitive tasks done by hand. The result is lost time, money and trust.',
      cards: [
        {
          title: 'Software that does not fit',
          text: 'Generic tools that force the organisation to adapt, instead of the other way around.'
        },
        {
          title: 'Undiscovered risks',
          text: 'Weaknesses in applications and networks that often surface only after an incident.'
        },
        {
          title: 'Manual work',
          text: 'Repetitive tasks, duplicated data and systems that do not talk to each other.'
        }
      ]
    },

    method: {
      kicker: 'THE SYNCTECHX CYCLE',
      title: 'From idea to a solution in production.',
      steps: [
        {
          n: '01',
          title: 'Discover',
          text: 'Understand the business, the users, the constraints and the outcomes the solution must achieve.'
        },
        {
          n: '02',
          title: 'Design',
          text: 'Define architecture, user experience and priorities in a clear, executable plan.'
        },
        {
          n: '03',
          title: 'Build',
          text: 'Develop, integrate, automate and test, with solid engineering and security practices from the start.'
        },
        {
          n: '04',
          title: 'Deliver & evolve',
          text: 'Go live, train teams, monitor and keep improving.'
        }
      ]
    },

    capabilities: {
      kicker: 'WHAT WE DO',
      title: 'Software, cybersecurity and AI automation under one roof.',
      body: 'Every project starts with a discovery conversation. From there, we combine our three areas in the way that makes sense for your context, without complicating what can be simple.',
      items: [
        {
          icon: Smartphone,
          title: 'Web & Mobile Apps',
          text: 'Web applications, websites, e-commerce and Android and iOS apps that are fast, secure and responsive.'
        },
        {
          icon: ShieldCheck,
          title: 'Cybersecurity',
          text: 'Vulnerability scanning and assessment, hardening, remediation, and network and cloud security.'
        },
        {
          icon: Workflow,
          title: 'Process Automation',
          text: 'Automated workflows and integrations across APIs, payments, ERP and the systems you already use.'
        },
        {
          icon: Monitor,
          title: 'Desktop & Platforms',
          text: 'Desktop applications, management systems, portals, dashboards and custom-built platforms.'
        },
        {
          icon: Radar,
          title: 'Penetration Testing',
          text: 'Authorised pentesting of web and mobile applications, APIs and networks, with a report and recommendations.'
        },
        {
          icon: Bot,
          title: 'AI Integration & Optimisation',
          text: 'Assistants, chatbots and AI features built into your systems, plus process and performance optimisation.'
        }
      ]
    },

    report: {
      kicker: 'WHAT WE DELIVER',
      title: 'Solutions ready for the next day.',
      body: 'Every deliverable, whether an application, a security assessment or an automation, is designed to be used. Leadership sees results, teams get what they need to operate, and the work is documented.',
      list: [
        'Software tested and deployed in production',
        'Source code and technical documentation',
        'Security reports with prioritised risks and a remediation plan',
        'Automations and AI integrations connected to your systems',
        'Training, support and continuous evolution'
      ],
      cta: 'Request a proposal'
    },

    regional: {
      kicker: 'LOCAL KNOWLEDGE, REGIONAL STANDARD',
      title: 'Technology built in Maputo, for those who need results.',
      body: 'SyncTechX is born close to the organisations it serves: growing businesses, institutions, distributed teams and companies that need practical technology. We combine international technical rigor with local context, so the solution works in the reality of Mozambique.',
      location: 'Maputo, Mozambique',
      note: 'Available for projects across Mozambique and the region.'
    },

    faq: {
      kicker: 'FREQUENTLY ASKED',
      title: 'Before we start, we align on what matters.',
      items: [
        {
          q: 'What kind of software do you build?',
          a: 'Web, mobile and desktop applications and any type of custom platform: management systems, portals, e-commerce, dashboards, APIs and integrations with the systems your organisation already uses.'
        },
        {
          q: 'How does security testing work?',
          a: 'We define the scope, scan and test the systems and deliver a report with prioritised risks and recommendations. Any vulnerability assessment or penetration test is performed only with written authorisation and agreed rules of engagement.'
        },
        {
          q: 'Can you add AI and automation to the systems we already use?',
          a: 'Yes. We review your current processes and systems, identify where automation or AI adds value and integrate it, usually through APIs. Feasibility is confirmed during discovery.'
        },
        {
          q: 'Do you offer maintenance and support after delivery?',
          a: 'Yes. After delivery we can support the solutions with maintenance, monitoring, optimisation and new features, under a scope agreed with you.'
        }
      ]
    },

    contact: {
      kicker: 'NEXT STEP',
      title: 'A 30-minute conversation to get started.',
      body: 'Share the context. We will help define the first scope, the right questions and the most useful path for your organisation.',
      name: 'Name',
      org: 'Organisation',
      email: 'Work email',
      phone: 'Phone number',
      message: 'What challenge do you want to solve?',
      submit: 'Request a conversation',
      privacy: 'By submitting, you agree to an initial contact about this request.'
    },

    footer: {
      line: 'Discover. Design. Build. Evolve.',
      legal: '© 2026 SyncTechX. All rights reserved.'
    }
  }
} as const;

const expandedCopy = {
  pt: {
    explainer: {
      kicker: 'EM TERMOS SIMPLES',
      title: 'A SyncTechX constrói software, protege-o e torna-o mais inteligente.',
      body: 'Começamos por compreender o seu negócio. Depois desenvolvemos aplicações web, mobile, desktop e plataformas, testamos e reforçamos a sua segurança, e usamos automação e IA para que a operação trabalhe melhor.',
      labels: ['Web', 'Mobile', 'Desktop', 'Cibersegurança', 'Automação & IA'],
      layerTitle: 'LAYERED VIEW / 05',
      layerText: 'Uma solução completa, de ponta a ponta.'
    },
    operating: {
      kicker: 'COMO OPERAMOS',
      title: 'Um projeto com princípio, meio e resultados.',
      body: 'O nosso trabalho é estruturado para que cada fase produza valor visível. O âmbito define o que vamos construir, proteger ou automatizar, a engenharia garante qualidade e segurança, e o acompanhamento mantém a solução a evoluir.',
      caption: 'CICLO DE ENTREGA / 04 ETAPAS',
      boxes: ['Compreender e desenhar', 'Construir e evoluir']
    },
    evidence: {
      kicker: 'PRODUTOS E PROJETOS',
      title: 'Tecnologia pensada para problemas reais.',
      body: 'Trabalhamos em plataformas de educação, saúde, reservas, comércio eletrónico e inteligência artificial, bem como em websites e sistemas para empresas e instituições. Cada projeto parte de uma necessidade concreta e termina numa solução utilizável.',
      caption: 'PRODUCT NOTE / SELECTED WORK',
      quote:
        'A nossa entrega liga software, segurança e inteligência artificial — para que a tecnologia avance dentro da operação.'
    },
    security: {
      kicker: 'CIBERSEGURANÇA',
      title: 'Cibersegurança que protege o que construímos — e o que já existe.',
      items: [
        {
          icon: Radar,
          title: 'Avaliação de vulnerabilidades',
          text: 'Análise (scanning) e priorização de fragilidades em sistemas, aplicações e infraestrutura.'
        },
        {
          icon: ShieldCheck,
          title: 'Testes de intrusão',
          text: 'Pentesting autorizado de aplicações web e mobile, APIs, redes e perímetro externo.'
        },
        {
          icon: LockKeyhole,
          title: 'Hardening & remediação',
          text: 'Correção de configurações, acessos e controlos, com plano de ação e retest.'
        },
        {
          icon: Activity,
          title: 'Segurança de rede & cloud',
          text: 'Firewalls, segmentação, servidores, cloud e gestão de risco.'
        }
      ]
    },
    stats: {
      kicker: 'SINAIS DE EXPERIÊNCIA',
      title: 'Experiência que se mede no trabalho entregue.',
      record: 'FIELD RECORD / 2026',
      items: [
        {
          value: '+2',
          label: 'anos no mercado',
          text: 'A construir software e capacidade tecnológica a partir de Moçambique.'
        },
        {
          value: '+10',
          label: 'clientes e parceiros',
          text: 'Organizações que já confiaram nos nossos serviços tecnológicos.'
        },
        {
          value: '2.º',
          label: 'lugar no hackathon MISAU',
          text: 'MVP de saúde digital desenvolvido em cerca de dois dias, no MISAU Digital Health Hackathon 2026.'
        }
      ]
    },
    partners: {
      kicker: 'CLIENTES & PARCEIROS',
      title: 'Organizações que confiam na SyncTechX.',
      note: 'Alguns dos clientes e parceiros que têm confiado nos nossos serviços.'
    },
    misc: {
      clarity: 'Operar com clareza é uma vantagem competitiva.',
      firstDecision: 'A primeira decisão é definir o que precisa de construir, proteger ou automatizar.',
      reportAlt: 'Diagrama conceptual do processo de entrega de soluções',
      heroAlt: 'Ilustração de uma plataforma de software e infraestrutura digital',
      heroLeft: 'SYS/01 — BUILD MAP',
      heroStatus: 'BUILD / READY',
      heroNote: '— engineered, not improvised',
      reportCaption: 'MODEL / DELIVERY / 04',
      layersAlt: 'Diagrama ilustrativo das camadas de uma solução tecnológica',
      operatingAlt: 'Diagrama ilustrativo do ciclo de entrega da SyncTechX',
      evidenceAlt: 'Mesa de trabalho com diagramas e desenhos de software',
      opsAlt: 'Equipa de engenharia a trabalhar em soluções tecnológicas',
      footerKicker: 'Software • Segurança • IA',
      footerText:
        'Desenvolvemos software, protegemos sistemas e automatizamos processos para manter as organizações em movimento.',
      terms: 'Termos e Condições',
      privacy: 'Política de Privacidade',
      footerTag: 'SOFTWARE COM CONTEXTO / 2026'
    }
  },

  en: {
    explainer: {
      kicker: 'IN PLAIN TERMS',
      title: 'SyncTechX builds software, secures it and makes it smarter.',
      body: 'We start by understanding your business. Then we develop web, mobile and desktop applications and platforms, test and strengthen their security, and use automation and AI to help your operation work better.',
      labels: ['Web', 'Mobile', 'Desktop', 'Cybersecurity', 'Automation & AI'],
      layerTitle: 'LAYERED VIEW / 05',
      layerText: 'A complete solution, end to end.'
    },
    operating: {
      kicker: 'HOW WE OPERATE',
      title: 'A project with a beginning, a middle and results.',
      body: 'Our work is structured so every phase produces visible value. Scope defines what we build, secure or automate, engineering ensures quality and security, and ongoing support keeps the solution evolving.',
      caption: 'DELIVERY CYCLE / 04 STAGES',
      boxes: ['Understand and design', 'Build and evolve']
    },
    evidence: {
      kicker: 'PRODUCTS AND PROJECTS',
      title: 'Technology designed for real problems.',
      body: 'We work on education, health, booking, e-commerce and artificial intelligence platforms, as well as websites and systems for businesses and institutions. Every project starts from a concrete need and ends in a usable solution.',
      caption: 'PRODUCT NOTE / SELECTED WORK',
      quote:
        'Our delivery connects software, security and artificial intelligence, so technology moves forward inside your operation.'
    },
    security: {
      kicker: 'CYBERSECURITY',
      title: 'Cybersecurity that protects what we build — and what already exists.',
      items: [
        {
          icon: Radar,
          title: 'Vulnerability assessment',
          text: 'Scanning and prioritisation of weaknesses across systems, applications and infrastructure.'
        },
        {
          icon: ShieldCheck,
          title: 'Penetration testing',
          text: 'Authorised pentesting of web and mobile applications, APIs, networks and the external perimeter.'
        },
        {
          icon: LockKeyhole,
          title: 'Hardening & remediation',
          text: 'Fixing configurations, access and controls, with an action plan and retest.'
        },
        {
          icon: Activity,
          title: 'Network & cloud security',
          text: 'Firewalls, segmentation, servers, cloud and risk management.'
        }
      ]
    },
    stats: {
      kicker: 'EXPERIENCE SIGNALS',
      title: 'Experience measured in delivered work.',
      record: 'FIELD RECORD / 2026',
      items: [
        {
          value: '+2',
          label: 'years in market',
          text: 'Building software and technology capability from Mozambique.'
        },
        {
          value: '+10',
          label: 'clients and partners',
          text: 'Organisations that have trusted our technology services.'
        },
        {
          value: '2nd',
          label: 'place at MISAU hackathon',
          text: 'A digital health MVP built in about two days at the MISAU Digital Health Hackathon 2026.'
        }
      ]
    },
    partners: {
      kicker: 'CLIENTS & PARTNERS',
      title: 'Organisations that trust SyncTechX.',
      note: 'Some of the clients and partners who have placed their trust in our services.'
    },
    misc: {
      clarity: 'Operating with clarity is a competitive advantage.',
      firstDecision: 'The first decision is defining what to build, secure or automate.',
      reportAlt: 'Conceptual diagram of the solution delivery process',
      heroAlt: 'Illustration of a software platform and digital infrastructure',
      heroLeft: 'SYS/01 — BUILD MAP',
      heroStatus: 'BUILD / READY',
      heroNote: '— engineered, not improvised',
      reportCaption: 'MODEL / DELIVERY / 04',
      layersAlt: 'Illustrative diagram of the layers of a technology solution',
      operatingAlt: 'Illustrative diagram of the SyncTechX delivery cycle',
      evidenceAlt: 'Workspace with diagrams and software design sketches',
      opsAlt: 'Engineering team working on technology solutions',
      footerKicker: 'Software • Security • AI',
      footerText:
        'We build software, secure systems and automate processes to keep organisations moving.',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      footerTag: 'SOFTWARE WITH CONTEXT / 2026'
    }
  }
} as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      className="group flex items-center gap-3"
      aria-label="SyncTechX home"
    >
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden">
        <img
          src={markImage}
          alt=""
          className="relative z-10 h-8 w-8 object-contain"
        />
      </span>

      <span
        className={`display text-xl font-semibold tracking-[-.07em] ${
          light ? "text-[#ffffff]" : "text-[#101114]"
        }`}
      >
        SyncTech<span className="text-[#1b4fff]">X</span>
      </span>
    </a>
  );
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [menuOpen, setMenuOpen] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = copy[locale];
  const x = expandedCopy[locale];

  const switchLocale = (next: Locale) => setLocale(next);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        form.reset();

        toast.success(
          locale === 'pt'
            ? 'Pedido enviado com sucesso. Ligaremos em breve.'
            : 'Request sent successfully. We will be in touch shortly.'
        );
      } else {
        let errorMessage =
          locale === 'pt'
            ? 'Não foi possível enviar o pedido. Tente novamente.'
            : 'We could not send your request. Please try again.';

        try {
          const data = await response.json();

          if (data?.errors?.length) {
            errorMessage = data.errors
              .map((error: { message?: string }) => error.message)
              .filter(Boolean)
              .join(', ');
          }
        } catch {
          // Keep the default error message if Formspree does not return JSON.
        }

        toast.error(errorMessage);
      }
    } catch {
      toast.error(
        locale === 'pt'
          ? 'Ocorreu um erro ao enviar o pedido. Verifique a sua ligação e tente novamente.'
          : 'There was an error sending your request. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const clients = [
    { src: "/clientes/pd.png", alt: "Project Direct" },
    { src: "/clientes/amecc.png", alt: "AMECC" },
    { src: "/clientes/ejem.png", alt: "EJEM" },
    { src: "/clientes/cacep.png", alt: "CACEP" },
    { src: "/clientes/chairman.png", alt: "ChairmanMediaHouse" },
    { src: "/clientes/m.png", alt: "M" },
    { src: "/clientes/bander.jpg", alt: "Bander Multi-Service" },
    { src: "/clientes/bac.png", alt: "Bola Ao Cesto" },
    { src: "/clientes/misau.png", alt: "MISAU" },
    { src: "/clientes/sity.png", alt: "SITY" }
  ];

  return (
    <div id="top" className="min-h-screen bg-[#ffffff] text-[#101114]">
      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10 text-white">
        <div className="container flex h-[76px] items-center justify-between">
          <Logo light />

          <nav className="hidden items-center gap-8 lg:flex">
            <a
              href="#metodo"
              className="eyebrow text-white/75 transition-colors hover:text-[#1b4fff]"
            >
              {t.nav.method}
            </a>

            <a
              href="#capacidades"
              className="eyebrow text-white/75 transition-colors hover:text-[#1b4fff]"
            >
              {t.nav.capabilities}
            </a>

            <a
              href="#perspetiva"
              className="eyebrow text-white/75 transition-colors hover:text-[#1b4fff]"
            >
              {t.nav.perspective}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1 border border-white/25 p-1 sm:flex">
              <button
                onClick={() => switchLocale("pt")}
                className={`mono px-2 py-1 text-[10px] ${
                  locale === "pt"
                    ? "bg-[#1b4fff] text-[#101114]"
                    : "text-white/70"
                }`}
              >
                PT
              </button>

              <button
                onClick={() => switchLocale("en")}
                className={`mono px-2 py-1 text-[10px] ${
                  locale === "en"
                    ? "bg-[#1b4fff] text-[#101114]"
                    : "text-white/70"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contacto"
              className="btn-press hidden border border-[#1b4fff] px-4 py-2.5 text-xs font-semibold text-[#1b4fff] transition-colors hover:bg-[#1b4fff] hover:text-[#101114] sm:block"
            >
              {t.nav.contact}
            </a>

            <button
              aria-label={t.nav.menu}
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 lg:hidden"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/15 bg-[#101114] px-5 py-6 lg:hidden">
            <div className="container flex flex-col gap-5">
              <a
                href="#metodo"
                onClick={() => setMenuOpen(false)}
                className="eyebrow text-white/80"
              >
                {t.nav.method}
              </a>

              <a
                href="#capacidades"
                onClick={() => setMenuOpen(false)}
                className="eyebrow text-white/80"
              >
                {t.nav.capabilities}
              </a>

              <a
                href="#perspetiva"
                onClick={() => setMenuOpen(false)}
                className="eyebrow text-white/80"
              >
                {t.nav.perspective}
              </a>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => switchLocale("pt")}
                  className={`mono border px-3 py-2 text-[10px] ${
                    locale === "pt"
                      ? "border-[#1b4fff] text-[#1b4fff]"
                      : "border-white/25 text-white/70"
                  }`}
                >
                  PT-PT
                </button>

                <button
                  onClick={() => switchLocale("en")}
                  className={`mono border px-3 py-2 text-[10px] ${
                    locale === "en"
                      ? "border-[#1b4fff] text-[#1b4fff]"
                      : "border-white/25 text-white/70"
                  }`}
                >
                  EN-GB
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="grain relative min-h-[620px] overflow-hidden bg-[#101114] text-[#ffffff]">
          <div className="absolute inset-0 dark-grid opacity-20" />

          <div className="container relative z-10 flex min-h-[620px] items-center py-28 lg:py-24">
            <div className="grid w-full items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              <div className="max-w-2xl">
                <div className="reveal eyebrow mb-6 text-[#1b4fff]">
                  {t.hero.kicker}
                </div>

                <h1 className="reveal reveal-d1 display max-w-xl text-[clamp(3rem,6vw,6.2rem)] font-medium leading-[.92]">
                  {t.hero.title}
                </h1>

                <p className="reveal reveal-d2 mt-7 max-w-lg text-base leading-relaxed text-white/72 md:text-lg">
                  {t.hero.body}
                </p>

                <div className="reveal reveal-d3 mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#contacto"
                    className="btn-press inline-flex items-center gap-3 bg-[#1b4fff] px-6 py-4 text-sm font-bold text-[#101114] hover:bg-[#dbe5ff]"
                  >
                    {t.hero.primary}
                    <ArrowUpRight size={17} />
                  </a>

                  <a
                    href="#metodo"
                    className="inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm text-white/80 hover:border-[#1b4fff] hover:text-[#1b4fff]"
                  >
                    {t.hero.secondary}
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="border border-white/20 bg-white/5 p-3 shadow-2xl shadow-black/20">
                  <img
                    src={heroImage}
                    alt={x.misc.heroAlt}
                    className="aspect-[4/3] w-full object-cover"
                  />

                  <div className="flex items-center justify-between border-t border-white/15 px-2 pt-3">
                    <span className="mono text-[10px] text-white/50">
                      {x.misc.heroLeft}
                    </span>

                    <span className="flex items-center gap-2 mono text-[10px] text-[#1b4fff]">
                      <span className="h-2 w-2 rounded-full bg-[#1b4fff]" />
                      {x.misc.heroStatus}
                    </span>
                  </div>
                </div>

                <div className="mono mt-3 text-right text-[10px] text-white/45">
                  {x.misc.heroNote}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#101114]/15 bg-[#ffffff]">
          <div className="container grid divide-y divide-[#101114]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {t.metrics.map((m) => (
              <div
                key={m.label}
                className="flex gap-5 py-8 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <div className="display text-4xl font-medium text-[#1b4fff]">
                  {m.value}
                </div>

                <div>
                  <div className="mono mb-2 text-[10px] uppercase tracking-[.15em] text-[#101114]/50">
                    {m.label}
                  </div>

                  <p className="max-w-xs text-sm leading-relaxed text-[#101114]/65">
                    {m.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f3f5f8] py-24 md:py-32">
          <div className="container grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <div className="eyebrow text-[#1b4fff]">
                {x.explainer.kicker}
              </div>

              <h2 className="display mt-8 max-w-2xl text-4xl font-medium leading-[.98] md:text-6xl">
                {x.explainer.title}
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#101114]/65">
                {x.explainer.body}
              </p>

              <div className="mt-9 flex flex-wrap gap-2">
                {x.explainer.labels.map((label, i) => (
                  <span
                    key={label}
                    className="mono border border-[#101114]/20 bg-white px-3 py-2 text-[10px] uppercase"
                  >
                    <span className="mr-2 text-[#1b4fff]">0{i + 1}</span>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src={layersImage}
                alt={x.misc.layersAlt}
                className="w-full object-cover"
              />

              <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-3 backdrop-blur">
                <div className="mono text-[9px] text-[#1b4fff]">
                  {x.explainer.layerTitle}
                </div>

                <div className="mt-1 text-xs text-[#101114]/65">
                  {x.explainer.layerText}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="capacidades"
          className="relative overflow-hidden bg-[#ffffff] py-24 md:py-32"
        >
          <div className="absolute left-8 top-9 hidden lg:block">
            <div className="mono text-[10px] text-[#101114]/35">
              SERVICE REGISTER / 06
            </div>

            <div className="mt-2 h-px w-36 bg-[#101114]/20" />
          </div>

          <div className="container">
            <div className="mb-14 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <div className="eyebrow text-[#1b4fff]">
                  {t.capabilities.kicker}
                </div>
              </div>

              <div>
                <h2 className="display max-w-3xl text-4xl font-medium leading-[.98] md:text-6xl">
                  {t.capabilities.title}
                </h2>

                <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#101114]/65">
                  {t.capabilities.body}
                </p>
              </div>
            </div>

            <div className="grid gap-px bg-[#101114]/15 sm:grid-cols-2 lg:grid-cols-3">
              {t.capabilities.items.map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group min-h-[230px] bg-[#ffffff] p-7 transition-colors hover:bg-[#f3f5f8]"
                  >
                    <div className="flex items-start justify-between">
                      <Icon
                        size={23}
                        strokeWidth={1.4}
                        className="text-[#1b4fff]"
                      />

                      <span className="mono text-[10px] text-[#101114]/40">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="display mt-14 text-xl font-medium">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#101114]/60">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#101114] py-20 text-[#ffffff] md:py-24">
          <div className="container">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="eyebrow text-[#1b4fff]">
                  {x.stats.kicker}
                </div>

                <h2 className="display mt-6 max-w-2xl text-4xl font-medium leading-[.98] md:text-5xl">
                  {x.stats.title}
                </h2>
              </div>

              <div className="mono text-[10px] text-white/45">
                {x.stats.record}
              </div>
            </div>

            <div className="grid gap-px bg-white/15 md:grid-cols-3">
              {x.stats.items.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#101114] p-6 md:p-8"
                >
                  <div className="display text-6xl font-medium text-[#1b4fff]">
                    {item.value}
                  </div>

                  <div className="mono mt-4 text-[10px] uppercase tracking-[.12em] text-white/65">
                    {item.label}
                  </div>

                  <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[#101114]/15 bg-[#ffffff] py-20 md:py-24">
          <div className="container">
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <div className="eyebrow text-[#1b4fff]">
                  {x.partners.kicker}
                </div>

                <h2 className="display mt-5 max-w-2xl text-3xl font-medium leading-tight md:text-4xl">
                  {x.partners.title}
                </h2>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-[#101114]/55">
                {x.partners.note}
              </p>
            </div>

            <div className="logo-marquee overflow-hidden border-y border-[#101114]/15 py-4">
              <div className="logo-track flex min-w-max gap-3">
                {clients.map((logo, i) => (
                  <div
                    key={`${logo.alt}-${i}`}
                    className="flex h-20 w-48 items-center justify-center border border-[#101114]/15 bg-[#f3f5f8] px-4"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="max-h-12 max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="perspetiva"
          className="relative overflow-hidden bg-[#ffffff] py-24 md:py-36"
        >
          <div className="absolute right-10 top-14 hidden text-right lg:block">
            <div className="mono text-[10px] text-[#101114]/35">
              DOSSIER / 01
            </div>

            <div className="mt-2 h-px w-24 bg-[#101114]/20" />

            <div className="mt-2 mono text-[9px] text-[#1b4fff]">
              SIGNAL / CLEAR
            </div>
          </div>

          <div className="container grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <div className="eyebrow text-[#1b4fff]">
                {t.signal.kicker}
              </div>

              <div className="signal-rule mt-10 text-sm text-[#101114]/55">
                {x.misc.clarity}
              </div>
            </div>

            <div className="max-w-4xl">
              <h2 className="display text-4xl font-medium leading-[.98] md:text-6xl">
                {t.signal.title}
              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#101114]/65">
                {t.signal.body}
              </p>

              <a
                href="#metodo"
                className="mt-9 inline-flex items-center gap-2 border-b border-[#101114] pb-2 text-sm font-semibold"
              >
                {t.signal.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#ffffff] py-24 text-[#101114] md:py-32">
          <div className="container grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <div className="eyebrow text-[#1b4fff]">
                {t.problem.kicker}
              </div>

              <h2 className="display mt-8 text-4xl font-medium leading-tight md:text-6xl">
                {t.problem.title}
              </h2>

              <p className="mt-8 max-w-md text-base leading-relaxed text-[#101114]/65">
                {t.problem.intro}
              </p>
            </div>

            <div className="grid gap-px bg-[#101114]/15 sm:grid-cols-3">
              {t.problem.cards.map((c, i) => (
                <div
                  key={c.title}
                  className="bg-[#ffffff] p-6 md:p-8"
                >
                  <div className="mono mb-16 text-[10px] text-[#1b4fff]">
                    0{i + 1} / 03
                  </div>

                  <h3 className="display text-2xl font-medium">
                    {c.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#101114]/60">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="metodo"
          className="relative overflow-hidden bg-[#f3f5f8] py-24 md:py-32"
        >
          <div className="absolute bottom-10 right-10 hidden lg:block">
            <div className="mono text-[10px] text-[#101114]/35">
              TRACE / 04—DELIVER
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-2 w-2 bg-[#1b4fff]" />
              <span className="h-px w-24 bg-[#101114]/25" />
              <span className="h-2 w-2 border border-[#1b4fff]" />
            </div>
          </div>

          <div className="container">
            <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
              <div>
                <div className="eyebrow text-[#1b4fff]">
                  {t.method.kicker}
                </div>

                <h2 className="display mt-8 max-w-md text-4xl font-medium leading-[.98] md:text-6xl">
                  {t.method.title}
                </h2>
              </div>

              <div className="grid border-l border-[#101114]/20">
                {t.method.steps.map((s) => (
                  <div
                    key={s.n}
                    className="group grid gap-5 border-b border-[#101114]/20 p-6 pl-7 transition-colors hover:bg-[#ffffff] md:grid-cols-[90px_1fr] md:p-8"
                  >
                    <div className="mono text-xs text-[#1b4fff]">
                      {s.n}
                    </div>

                    <div>
                      <h3 className="display text-2xl font-medium">
                        {s.title}
                      </h3>

                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#101114]/60">
                        {s.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#ffffff] py-24 md:py-32">
          <div className="container grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative order-2 lg:order-1">
              <img
                src={operatingImage}
                alt={x.misc.operatingAlt}
                className="w-full object-cover"
              />

              <div className="absolute bottom-5 left-5 mono bg-[#101114] px-3 py-2 text-[10px] text-white">
                {x.operating.caption}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="eyebrow text-[#1b4fff]">
                {x.operating.kicker}
              </div>

              <h2 className="display mt-8 max-w-xl text-4xl font-medium leading-[.98] md:text-6xl">
                {x.operating.title}
              </h2>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-[#101114]/65">
                {x.operating.body}
              </p>

              <div className="mt-9 grid grid-cols-2 gap-px bg-[#101114]/15">
                <div className="bg-[#ffffff] p-5">
                  <div className="mono text-[10px] text-[#1b4fff]">
                    01—02
                  </div>

                  <div className="mt-5 text-sm font-semibold">
                    {x.operating.boxes[0]}
                  </div>
                </div>

                <div className="bg-[#ffffff] p-5">
                  <div className="mono text-[10px] text-[#1b4fff]">
                    03—04
                  </div>

                  <div className="mt-5 text-sm font-semibold">
                    {x.operating.boxes[1]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f3f5f8] py-24 md:py-28">
          <div className="container">
            <div className="mb-12 grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
              <div>
                <div className="eyebrow text-[#1b4fff]">
                  {x.security.kicker}
                </div>
              </div>

              <div>
                <h2 className="display max-w-3xl text-4xl font-medium leading-[.98] md:text-5xl">
                  {x.security.title}
                </h2>
              </div>
            </div>

            <div className="grid gap-px bg-[#101114]/15 md:grid-cols-2 lg:grid-cols-4">
              {x.security.items.map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-[#f3f5f8] p-6 md:p-8"
                  >
                    <div className="flex items-start justify-between">
                      <Icon
                        size={22}
                        strokeWidth={1.5}
                        className="text-[#1b4fff]"
                      />

                      <span className="mono text-[10px] text-[#101114]/40">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="display mt-12 text-2xl font-medium">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#101114]/60">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#f3f5f8] py-24 text-[#101114] md:py-32">
          <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div className="relative overflow-hidden">
              <img
                src={networkImage}
                alt={x.misc.reportAlt}
                className="h-[420px] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 mono text-[10px] text-[#1b4fff]">
                {x.misc.reportCaption}
              </div>
            </div>

            <div>
              <div className="eyebrow text-[#1b4fff]">
                {t.report.kicker}
              </div>

              <h2 className="display mt-8 text-4xl font-medium leading-[.98] md:text-6xl">
                {t.report.title}
              </h2>

              <p className="mt-8 text-base leading-relaxed text-[#101114]/65">
                {t.report.body}
              </p>

              <ul className="mt-8 space-y-3 border-t border-[#101114]/15 pt-6">
                {t.report.list.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#101114]/75"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-[#1b4fff]"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className="mt-9 inline-flex items-center gap-2 border-b border-[#1b4fff] pb-2 text-sm font-semibold text-[#1b4fff]"
              >
                {t.report.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#ffffff] py-24 md:py-32">
          <div className="container grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div className="relative">
              <img
                src={evidenceImage}
                alt={x.misc.evidenceAlt}
                className="w-full object-cover grayscale-[35%]"
              />

              <div className="absolute left-5 top-5 border border-white/70 bg-black/40 px-3 py-2 mono text-[10px] text-white">
                {x.evidence.caption}
              </div>
            </div>

            <div>
              <div className="eyebrow text-[#1b4fff]">
                {x.evidence.kicker}
              </div>

              <h2 className="display mt-8 max-w-xl text-4xl font-medium leading-[.98] md:text-6xl">
                {x.evidence.title}
              </h2>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-[#101114]/65">
                {x.evidence.body}
              </p>

              <div className="mt-8 border-l-2 border-[#1b4fff] pl-5 text-sm leading-relaxed text-[#101114]/65">
                {x.evidence.quote}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f4f6fa] py-24 md:py-32">
          <div className="container grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="eyebrow text-[#1b4fff]">
                {t.regional.kicker}
              </div>

              <h2 className="display mt-8 max-w-3xl text-4xl font-medium leading-[.98] md:text-6xl">
                {t.regional.title}
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#101114]/65">
                {t.regional.body}
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <span className="mono border border-[#101114]/25 px-4 py-3 text-[10px] uppercase">
                  <MapPin
                    size={13}
                    className="mr-2 inline text-[#1b4fff]"
                  />
                  {t.regional.location}
                </span>

                <span className="mono border border-[#101114]/25 px-4 py-3 text-[10px] uppercase">
                  {t.regional.note}
                </span>
              </div>
            </div>

            <div className="relative">
              <img
                src={opsImage}
                alt={x.misc.opsAlt}
                className="aspect-[4/5] w-full object-cover grayscale-[55%] contrast-105"
              />

              <div className="absolute inset-4 border border-white/40" />

              <div className="absolute left-7 top-7 mono text-[10px] text-white drop-shadow">
                MAPUTO / FIELD UNIT 01
              </div>

              <div className="absolute right-7 top-7 flex items-center gap-2 mono text-[10px] text-[#1b4fff]">
                <span className="h-2 w-2 rounded-full bg-[#1b4fff]" />
                SYNC
              </div>

              <div className="absolute -bottom-5 -left-5 bg-[#1b4fff] p-5 text-[#101114] md:-left-8">
                <div className="mono text-[10px]">
                  FIELD NOTE / 001
                </div>

                <div className="display mt-3 text-2xl font-medium">
                  Building Software. Engineering Solutions.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#ffffff] py-24 md:py-32">
          <div className="container grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <div className="eyebrow text-[#1b4fff]">
                {t.faq.kicker}
              </div>

              <h2 className="display mt-8 text-4xl font-medium leading-tight md:text-5xl">
                {t.faq.title}
              </h2>
            </div>

            <div className="border-t border-[#101114]/20">
              {t.faq.items.map((item, i) => (
                <div
                  key={item.q}
                  className="border-b border-[#101114]/20"
                >
                  <button
                    onClick={() => setFaq(faq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="display text-xl font-medium">
                      {item.q}
                    </span>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 transition-transform ${
                        faq === i
                          ? 'rotate-180 text-[#1b4fff]'
                          : ''
                      }`}
                    />
                  </button>

                  {faq === i && (
                    <p className="max-w-2xl pb-7 pr-10 text-sm leading-relaxed text-[#101114]/65">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contacto"
          className="relative overflow-hidden bg-[#101114] py-24 text-[#ffffff] md:py-32"
        >
          <div className="absolute right-10 top-12 hidden lg:block">
            <div className="mono text-[10px] text-white/40">
              CONTACT / INTAKE
            </div>

            <div className="mt-2 h-px w-36 bg-[#1b4fff]" />

            <div className="mt-2 mono text-[9px] text-[#1b4fff]">
              STATUS / OPEN
            </div>
          </div>

          <div className="container grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <div className="eyebrow text-[#1b4fff]">
                {t.contact.kicker}
              </div>

              <h2 className="display mt-8 max-w-xl text-5xl font-medium leading-[.93] md:text-7xl">
                {t.contact.title}
              </h2>

              <p className="mt-8 max-w-md text-base leading-relaxed text-white/65">
                {t.contact.body}
              </p>

              <div className="signal-rule mt-10 text-sm text-white/50">
                {x.misc.firstDecision}
              </div>

              {/* Contact details */}
              <div className="mt-10 space-y-5 border-t border-white/15 pt-7">
                {/* Phone */}
                <a
                  href="tel:+258847529665"
                  className="group flex items-center gap-4 transition-colors hover:text-[#1b4fff]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/15 transition-colors group-hover:border-[#1b4fff]">
                    <span className="text-base">☎</span>
                  </span>

                  <div>
                    <div className="mt-1 text-sm text-white/80 group-hover:text-[#1b4fff]">
                      +258 84 752 9665
                    </div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:hello@synctechx.com"
                  className="group flex items-center gap-4 transition-colors hover:text-[#1b4fff]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/15 transition-colors group-hover:border-[#1b4fff]">
                    <Mail size={17} strokeWidth={1.5} />
                  </span>

                  <div>
                    <div className="mt-1 text-sm text-white/80 group-hover:text-[#1b4fff]">
                      hello@synctechx.com
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <form
              action={formspreeEndpoint}
              method="POST"
              onSubmit={handleSubmit}
              className="border-t border-white/20 pt-2"
            >
              <label className="block border-b border-white/20 py-5">
                <span className="mono text-[10px] uppercase text-white/50">
                  {t.contact.name}
                </span>

                <input
                  required
                  type="text"
                  name="name"
                  autoComplete="name"
                  className="mt-2 block w-full bg-transparent text-lg text-white outline-none placeholder:text-white/35"
                  placeholder="Ada Lovelace"
                />
              </label>

              <label className="block border-b border-white/20 py-5">
                <span className="mono text-[10px] uppercase text-white/50">
                  {t.contact.org}
                </span>

                <input
                  required
                  type="text"
                  name="organization"
                  autoComplete="organization"
                  className="mt-2 block w-full bg-transparent text-lg text-white outline-none placeholder:text-white/35"
                  placeholder={
                    locale === 'pt'
                      ? 'Organização'
                      : 'Organisation'
                  }
                />
              </label>

              <label className="block border-b border-white/20 py-5">
                <span className="mono text-[10px] uppercase text-white/50">
                  {t.contact.email}
                </span>

                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="mt-2 block w-full bg-transparent text-lg text-white outline-none placeholder:text-white/35"
                  placeholder="you@company.com"
                />
              </label>

              <label className="block border-b border-white/20 py-5">
                <span className="mono text-[10px] uppercase text-white/50">
                  {t.contact.phone}
                </span>

                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  className="mt-2 block w-full bg-transparent text-lg text-white outline-none placeholder:text-white/35"
                  placeholder="+258 84 000 0000"
                />
              </label>

              <label className="block border-b border-white/20 py-5">
                <span className="mono text-[10px] uppercase text-white/50">
                  {t.contact.message}
                </span>

                <textarea
                  required
                  name="message"
                  rows={3}
                  className="mt-2 block w-full resize-none bg-transparent text-lg text-white outline-none placeholder:text-white/35"
                  placeholder="..."
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-5 pt-7">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn-press inline-flex items-center gap-3 bg-[#1b4fff] px-6 py-4 text-sm font-bold text-[#101114] hover:bg-[#dbe5ff] ${
                    isSubmitting
                      ? 'cursor-not-allowed opacity-60'
                      : ''
                  }`}
                >
                  {isSubmitting
                    ? locale === 'pt'
                      ? 'A enviar...'
                      : 'Sending...'
                    : t.contact.submit}

                  {!isSubmitting && <ArrowUpRight size={17} />}
                </button>

                <span className="max-w-xs text-[11px] leading-relaxed text-white/45">
                  {t.contact.privacy}
                </span>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-[#101114] pt-12 text-[#ffffff]">
        <div className="container relative z-10">
          <div className="flex flex-col gap-10 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="mono mb-4 text-[10px] uppercase tracking-[0.18em] text-white/40">
                {x.misc.footerKicker}
              </p>

              <p className="display max-w-lg text-xl font-medium leading-[1.2] sm:text-2xl md:text-[1.7rem]">
                {x.misc.footerText}
              </p>
            </div>

            <div className="flex shrink-0 gap-4">
              <a
                href="mailto:hello@synctechx.com"
                aria-label="Email"
                className="grid h-10 w-10 place-items-center border border-white/20 transition-colors hover:border-[#1b4fff] hover:text-[#1b4fff]"
              >
                <Mail size={16} />
              </a>

              <a
                href="tel:+258847529665"
                aria-label="Phone"
                className="grid h-10 w-10 place-items-center border border-white/20 transition-colors hover:border-[#1b4fff] hover:text-[#1b4fff]"
              >
                <span className="text-sm font-medium">☎</span>
              </a>

              <a
                href="https://www.linkedin.com/company/synctechx/?viewAsMember=true"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center border border-white/20 transition-colors hover:border-[#1b4fff] hover:text-[#1b4fff]"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <span>{t.footer.legal}</span>

              <a
                href="tel:+258847529665"
                className="transition-colors hover:text-white"
              >
                +258 84 752 9665
              </a>

              <span className="hidden text-white/20 sm:block">/</span>

              <a
                href="/terms"
                className="transition-colors hover:text-white"
              >
                {x.misc.terms}
              </a>

              <a
                href="/privacy"
                className="transition-colors hover:text-white"
              >
                {x.misc.privacy}
              </a>
            </div>

            <span className="mono">
              {x.misc.footerTag}
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-[-0.5rem] h-[clamp(6rem,16vw,14rem)] overflow-hidden select-none"
        >
          <div
            className="absolute bottom-[-0.34em] left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(5.5rem,19vw,17rem)] font-black leading-none tracking-[-0.08em] text-white/[0.055]"
          >
            SYNCTECHX
          </div>
        </div>
      </footer>
    </div>
  );
}