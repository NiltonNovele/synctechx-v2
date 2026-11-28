/* SyncTechX Signal Noir: floating assistant. Rule-based (no external API), bilingual PT-PT / EN-GB, hands off to WhatsApp when it cannot answer. */
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowUp, ArrowUpRight, ChevronDown, MessageCircle, RotateCcw, X } from 'lucide-react';

const WHATSAPP_NUMBER = '258847529665';
const PHONE_DISPLAY = '+258 84 752 9665';
const EMAIL = 'hello@synctechx.com';

const STORAGE_KEY = 'stx-chat-v2';
const TEASER_KEY = 'stx-chat-teaser';
const MOBILE_QUERY = '(max-width: 639px), (max-height: 500px) and (pointer: coarse)';
const MAX_INPUT = 500;

type Lang = 'pt' | 'en';

type Action = { label: string; href: string; external?: boolean };

type Message = {
  id: number;
  from: 'bot' | 'user';
  text: string;
  time: number;
  actions?: Action[];
  topic?: IntentId;
};

type Reply = { text: string; actions?: Action[] };

/* ---------- helpers ---------- */

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const formatTime = (time: number, lang: Lang) =>
  new Date(time).toLocaleTimeString(lang === 'pt' ? 'pt-PT' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit'
  });

// Storage can throw (private mode, blocked site data), so every access is guarded.
const storage = {
  get(key: string) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      /* the chat still works without persistence */
    }
  }
};

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);

  return matches;
}

/* ---------- language detection ---------- */

const PT_HINTS = [
  'ola', 'bom', 'boa', 'voces', 'voce', 'quais', 'quanto', 'quanta', 'como',
  'onde', 'quero', 'preciso', 'servicos', 'preco', 'obrigado', 'obrigada',
  'fazem', 'tem', 'uma', 'para', 'custa', 'empresa', 'loja', 'seguranca',
  'gostaria', 'podem', 'pode', 'nao', 'sim', 'sobre', 'quem', 'que', 'tudo',
  'dia', 'tarde', 'noite', 'prazo', 'contacto', 'morada', 'falar', 'ajuda',
  'meu', 'minha', 'nosso', 'nossa', 'fazer', 'desenvolvem', 'automatizar',
  'testes', 'sistema', 'rede', 'aplicacao', 'intrusao', 'fui', 'atacado'
];

const EN_HINTS = [
  'hello', 'hi', 'hey', 'the', 'what', 'how', 'much', 'you', 'your', 'services',
  'price', 'cost', 'where', 'need', 'want', 'can', 'are', 'is', 'thanks',
  'thank', 'please', 'with', 'for', 'and', 'does', 'about', 'who', 'long',
  'looking', 'help', 'security', 'my', 'our', 'we', 'build', 'develop',
  'automate', 'testing', 'system', 'network', 'been', 'hacked'
];

function detectLang(text: string, current: Lang): Lang {
  const tokens = normalize(text).split(' ');
  let pt = 0;
  let en = 0;
  for (const t of tokens) {
    if (PT_HINTS.includes(t)) pt++;
    if (EN_HINTS.includes(t)) en++;
  }
  if (en > pt) return 'en';
  if (pt > en) return 'pt';
  return current;
}

/* ---------- intents (keywords are written without accents) ---------- */

type IntentId =
  | 'human' | 'incident' | 'pricing' | 'contact' | 'authorisation'
  | 'vulnscan' | 'pentest' | 'hardening' | 'netsec' | 'security'
  | 'ai' | 'optimisation' | 'integration' | 'automation'
  | 'mobile' | 'desktop' | 'web' | 'platforms' | 'software'
  | 'timeline' | 'location' | 'process' | 'support' | 'clients' | 'languages'
  | 'services' | 'about' | 'greeting' | 'thanks' | 'bye';

type Intent = { id: IntentId; low?: boolean; kw: string[] };

// Order matters: on a tie, the earlier intent wins (specific topics come first).
const INTENTS: Intent[] = [
  {
    id: 'human',
    kw: ['whatsapp', 'humano', 'pessoa', 'atendente', 'falar com alguem', 'human', 'agent', 'real person', 'speak to someone', 'talk to someone', 'talk to a person']
  },
  {
    id: 'incident',
    kw: ['fui hackeado', 'fomos hackeados', 'hackeado', 'hackeada', 'hackeados', 'invadido', 'invadida', 'invadiram', 'fui atacado', 'fomos atacados', 'sob ataque', 'ransomware', 'been hacked', 'got hacked', 'was hacked', 'hacked', 'breached', 'data breach', 'under attack', 'compromised', 'incidente', 'incident']
  },
  {
    id: 'pricing',
    kw: ['preco', 'precos', 'custa', 'custo', 'quanto', 'orcamento', 'valor', 'proposta', 'price', 'pricing', 'cost', 'how much', 'quote', 'budget', 'estimate', 'fee', 'fees']
  },
  {
    id: 'contact',
    kw: ['contacto', 'contactos', 'contactar', 'email', 'e mail', 'telefone', 'telemovel', 'ligar', 'numero', 'contact', 'phone', 'call', 'reach', 'linkedin', 'mail']
  },

  /* --- cybersecurity --- */
  {
    id: 'authorisation',
    kw: ['autorizacao', 'autorizado', 'legal', 'permissao', 'confidencialidade', 'authorisation', 'authorization', 'authorised', 'authorized', 'permission', 'confidentiality', 'rules of engagement']
  },
  {
    id: 'vulnscan',
    kw: ['vulnerabilidade', 'vulnerabilidades', 'avaliacao de vulnerabilidades', 'analise de vulnerabilidades', 'scan', 'scanning', 'vulnerability', 'vulnerabilities', 'vulnerability scanning', 'vulnerability assessment', 'security assessment', 'avaliacao de seguranca', 'auditoria', 'audit']
  },
  {
    id: 'pentest',
    kw: ['pentest', 'pentests', 'pentesting', 'pen test', 'penetration', 'penetration test', 'teste de intrusao', 'testes de intrusao', 'intrusao', 'ethical hacking', 'testar a seguranca', 'test the security']
  },
  {
    id: 'hardening',
    kw: ['hardening', 'remediacao', 'remediation', 'corrigir falhas', 'fix vulnerabilities', 'corrigir vulnerabilidades', 'retest']
  },
  {
    id: 'netsec',
    kw: ['firewall', 'firewalls', 'seguranca de rede', 'seguranca da rede', 'seguranca cloud', 'seguranca na cloud', 'network security', 'cloud security', 'segmentacao', 'segmentation', 'rede', 'network']
  },
  {
    id: 'security',
    kw: ['seguranca', 'ciberseguranca', 'security', 'cybersecurity', 'cyber security', 'cyber', 'hack', 'hacker', 'hackers', 'ataque', 'ataques', 'attack', 'attacks', 'proteger', 'protect', 'protecao', 'protection', 'phishing', 'malware', 'virus']
  },

  /* --- automation and AI --- */
  {
    id: 'ai',
    kw: ['ia', 'ai', 'inteligencia artificial', 'artificial intelligence', 'integracao de ia', 'integrar ia', 'ai integration', 'chatbot', 'chatbots', 'bot', 'assistente virtual', 'virtual assistant', 'machine learning', 'chatgpt', 'llm']
  },
  {
    id: 'optimisation',
    kw: ['otimizacao', 'otimizar', 'optimizacao', 'optimizar', 'optimisation', 'optimization', 'optimise', 'optimize', 'desempenho', 'performance', 'lento', 'lenta', 'slow', 'eficiencia', 'efficiency', 'melhorar processos', 'improve processes']
  },
  {
    id: 'integration',
    kw: ['integracao', 'integracoes', 'integrar', 'integration', 'integrations', 'integrate', 'api', 'apis', 'erp', 'crm', 'odoo', 'pagamento', 'pagamentos', 'payment', 'payments', 'mpesa', 'm pesa', 'emola', 'e mola']
  },
  {
    id: 'automation',
    kw: ['automacao', 'automacoes', 'automatizar', 'automatizacao', 'automatico', 'automation', 'automate', 'automated', 'process automation', 'automacao de processos', 'workflow', 'workflows', 'tarefas repetitivas', 'repetitive tasks', 'manual']
  },

  /* --- software development --- */
  {
    id: 'mobile',
    kw: ['app', 'apps', 'aplicativo', 'aplicativos', 'mobile', 'android', 'ios', 'iphone', 'react native', 'mobile app', 'aplicacao movel', 'aplicacoes moveis', 'telemoveis']
  },
  {
    id: 'desktop',
    kw: ['desktop', 'desktop app', 'desktop apps', 'computador', 'windows', 'macos', 'programa para pc']
  },
  {
    id: 'web',
    kw: ['website', 'websites', 'web site', 'site', 'sites', 'web', 'web app', 'web apps', 'aplicacao web', 'aplicacoes web', 'pagina', 'landing', 'loja online', 'ecommerce', 'e commerce', 'loja virtual', 'online store', 'webshop', 'shop']
  },
  {
    id: 'platforms',
    kw: ['plataforma', 'plataformas', 'platform', 'platforms', 'portal', 'dashboard', 'sistema', 'sistema de gestao', 'software de gestao', 'gestao', 'management system', 'management software', 'inventario', 'stock', 'faturacao', 'pos', 'saas', 'marketplace']
  },
  {
    id: 'software',
    kw: ['software', 'aplicacao', 'aplicacoes', 'application', 'applications', 'desenvolvimento', 'desenvolver', 'desenvolvem', 'development', 'develop', 'programacao', 'programming', 'custom system']
  },

  /* --- company --- */
  {
    id: 'timeline',
    kw: ['prazo', 'prazos', 'quanto tempo', 'demora', 'demoram', 'tempo de entrega', 'how long', 'timeline', 'deadline', 'delivery time', 'turnaround', 'duration']
  },
  {
    id: 'process',
    kw: ['como funciona', 'processo de trabalho', 'metodo', 'etapas', 'passos', 'como trabalham', 'how it works', 'how do you work', 'your process', 'method', 'steps', 'methodology']
  },
  {
    id: 'support',
    kw: ['suporte', 'manutencao', 'apos a entrega', 'depois da entrega', 'acompanhamento', 'support', 'maintenance', 'after delivery', 'after launch']
  },
  {
    id: 'location',
    kw: ['onde', 'localizacao', 'localizados', 'maputo', 'morada', 'endereco', 'escritorio', 'sede', 'mocambique', 'regiao', 'location', 'located', 'where', 'address', 'office', 'based', 'region', 'beira', 'nampula']
  },
  {
    id: 'clients',
    kw: ['clientes', 'portfolio', 'portefolio', 'projetos', 'projectos', 'trabalhos', 'exemplos', 'referencias', 'cases', 'clients', 'projects', 'examples', 'references', 'hackathon', 'misau']
  },
  {
    id: 'languages',
    kw: ['ingles', 'english', 'portugues', 'portuguese', 'idioma', 'idiomas', 'language', 'languages']
  },
  {
    id: 'services',
    kw: ['servico', 'servicos', 'o que fazem', 'oferecem', 'fazem', 'trabalham', 'areas', 'services', 'offer', 'what do you do', 'solutions', 'solucoes']
  },
  {
    id: 'about',
    kw: ['quem sao', 'quem somos', 'sobre', 'empresa', 'synctechx', 'about', 'who are', 'company', 'historia', 'fundada', 'founded']
  },
  {
    id: 'greeting',
    low: true,
    kw: ['ola', 'oi', 'bom dia', 'boa tarde', 'boa noite', 'boas', 'tudo bem', 'hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening']
  },
  {
    id: 'thanks',
    low: true,
    kw: ['obrigado', 'obrigada', 'obg', 'valeu', 'thanks', 'thank you', 'thx']
  },
  {
    id: 'bye',
    low: true,
    kw: ['adeus', 'tchau', 'ate logo', 'bye', 'goodbye', 'see you']
  }
];

function score(norm: string, tokens: Set<string>, kw: string[]) {
  const padded = ` ${norm}`;
  let s = 0;
  for (const k of kw) {
    const words = k.split(' ').length;
    // Short keywords must match a whole word. Longer ones must start a word
    // (so "ligar" no longer matches "desligar"). Phrases weigh more than single words.
    if (k.length <= 4 && words === 1) {
      if (tokens.has(k)) s++;
    } else if (padded.includes(` ${k}`)) {
      s += words;
    }
  }
  return s;
}

function matchIntent(text: string): IntentId | null {
  const norm = normalize(text);
  const tokens = new Set(norm.split(' '));

  let best: IntentId | null = null;
  let bestScore = 0;

  for (const intent of INTENTS.filter((i) => !i.low)) {
    const s = score(norm, tokens, intent.kw);
    if (s > bestScore) {
      best = intent.id;
      bestScore = s;
    }
  }
  if (best) return best;

  for (const intent of INTENTS.filter((i) => i.low)) {
    if (score(norm, tokens, intent.kw) > 0) return intent.id;
  }
  return null;
}

// Long or multi-question messages are better handled by a person.
function isTooComplex(text: string) {
  const words = text.trim().split(/\s+/).length;
  const questions = (text.match(/\?/g) || []).length;
  return text.length > 220 || words > 40 || questions >= 3;
}

/* ---------- answers ---------- */

const formAction = (lang: Lang): Action => ({
  label: lang === 'pt' ? 'Pedir uma conversa' : 'Request a conversation',
  href: '#contacto'
});

const waAction = (lang: Lang, text?: string): Action => ({
  label: lang === 'pt' ? 'Falar no WhatsApp' : 'Chat on WhatsApp',
  href: whatsappLink(
    text ??
      (lang === 'pt'
        ? 'Olá SyncTechX! Gostaria de falar com a equipa.'
        : 'Hello SyncTechX! I would like to talk to the team.')
  ),
  external: true
});

const ANSWERS: Record<Lang, Record<IntentId, (lang: Lang) => Reply>> = {
  pt: {
    greeting: () => ({
      text: 'Olá! Sou o assistente da SyncTechX. Posso ajudar com desenvolvimento de software, cibersegurança, automação e IA.\n\nEscolha um tema abaixo ou escreva a sua pergunta. Também respondo em inglês.'
    }),
    about: () => ({
      text: 'A SyncTechX é uma empresa de tecnologia sediada em Maputo, Moçambique, fundada em 2024. Trabalhamos em três áreas: desenvolvimento de software, cibersegurança, e automação, integração de IA e otimização. Building Software. Engineering Solutions.'
    }),
    services: (l) => ({
      text: 'Trabalhamos em três áreas:\n1. Desenvolvimento de Software: apps web, mobile, desktop e plataformas\n2. Cibersegurança: avaliação de vulnerabilidades, testes de intrusão, hardening e segurança de rede e cloud\n3. Automação e IA: automação de processos, integrações, soluções de IA e otimização\n\nQual delas lhe interessa?',
      actions: [formAction(l)]
    }),
    software: (l) => ({
      text: 'Desenvolvemos software à medida: aplicações web, mobile (Android e iOS) e desktop, sistemas de gestão, portais e qualquer tipo de plataforma. Entregamos o software testado, com documentação e código-fonte.',
      actions: [formAction(l)]
    }),
    web: (l) => ({
      text: 'Criamos websites, aplicações web, lojas online e portais rápidos, seguros e responsivos, com tecnologias modernas como React, Next.js e Node.js.',
      actions: [formAction(l)]
    }),
    mobile: (l) => ({
      text: 'Desenvolvemos apps para Android e iOS, ligadas a APIs e pensadas para os seus clientes e equipas.',
      actions: [formAction(l)]
    }),
    desktop: (l) => ({
      text: 'Criamos aplicações desktop e ferramentas internas à medida para a operação diária da sua organização.',
      actions: [formAction(l)]
    }),
    platforms: (l) => ({
      text: 'Construímos plataformas à medida: sistemas de gestão, portais, dashboards, e-commerce, reservas, educação, saúde e outras. Conte-nos o que precisa de gerir.',
      actions: [formAction(l)]
    }),
    security: (l) => ({
      text: 'Em cibersegurança oferecemos:\n• Análise e avaliação de vulnerabilidades\n• Testes de intrusão (pentesting)\n• Hardening e remediação\n• Segurança de rede e cloud\n\nTodos os testes são feitos apenas com autorização escrita e âmbito definido.',
      actions: [formAction(l)]
    }),
    vulnscan: (l) => ({
      text: 'Analisamos os seus sistemas, aplicações e infraestrutura para identificar vulnerabilidades, priorizamo-las por risco e recomendamos como as corrigir. É um bom primeiro passo para conhecer o seu estado de segurança.',
      actions: [formAction(l)]
    }),
    pentest: (l) => ({
      text: 'Fazemos testes de intrusão autorizados a aplicações web e mobile, APIs, redes e perímetro externo, simulando um atacante de forma controlada. No fim recebe um relatório com os riscos e as recomendações.',
      actions: [formAction(l)]
    }),
    hardening: (l) => ({
      text: 'Fazemos hardening e remediação: correção de configurações, acessos e controlos, com plano de ação e retest para confirmar as correções.',
      actions: [formAction(l)]
    }),
    netsec: (l) => ({
      text: 'Tratamos da segurança de rede e cloud: firewalls, segmentação, servidores, configurações cloud e gestão de risco.',
      actions: [formAction(l)]
    }),
    authorisation: (l) => ({
      text: 'Qualquer avaliação de vulnerabilidades ou teste de intrusão exige autorização escrita do responsável pelos sistemas, âmbito definido e regras de engagement acordadas. Sem isso, não testamos.',
      actions: [formAction(l)]
    }),
    incident: (l) => ({
      text: 'Se suspeita de um incidente, fale já com a nossa equipa. Entretanto, não apague ficheiros nem registos, isole os equipamentos afetados da rede e altere palavras-passe importantes a partir de um dispositivo seguro.',
      actions: [waAction(l, 'Olá SyncTechX! Suspeito de um incidente de segurança e preciso de ajuda.'), formAction(l)]
    }),
    automation: (l) => ({
      text: 'Automatizamos tarefas repetitivas e fluxos de trabalho, ligando os sistemas que já utiliza. Diga-nos que processo hoje é feito à mão.',
      actions: [formAction(l)]
    }),
    ai: (l) => ({
      text: 'Integramos inteligência artificial nos seus sistemas: chatbots, assistentes virtuais e funcionalidades inteligentes adaptadas ao seu caso. A viabilidade é avaliada na fase de descoberta.',
      actions: [formAction(l)]
    }),
    integration: (l) => ({
      text: 'Ligamos sistemas através de APIs: pagamentos, ERP e outras ferramentas, para que a informação circule sem trabalho duplicado. Indique-nos que sistemas quer ligar.',
      actions: [formAction(l)]
    }),
    optimisation: (l) => ({
      text: 'Analisamos processos e sistemas para encontrar estrangulamentos e melhorar o desempenho e a eficiência, com automação ou IA onde fizer sentido.',
      actions: [formAction(l)]
    }),
    pricing: (l) => ({
      text: 'O preço depende do âmbito e da complexidade de cada projeto. Começamos por uma conversa de 30 minutos para perceber o que precisa e, depois, preparamos uma proposta.',
      actions: [formAction(l), waAction(l, 'Olá SyncTechX! Gostaria de pedir uma proposta.')]
    }),
    timeline: (l) => ({
      text: 'Depende do âmbito: um website simples demora menos do que uma plataforma à medida, e o prazo de um teste de segurança ou de uma automação depende dos sistemas envolvidos. Os prazos ficam definidos na proposta.',
      actions: [waAction(l, 'Olá SyncTechX! Gostaria de saber o prazo para o meu projeto.')]
    }),
    location: () => ({
      text: 'Estamos em Maputo, Moçambique, e estamos disponíveis para projetos em todo o país e na região.'
    }),
    contact: (l) => ({
      text: `Pode falar connosco por:\n• WhatsApp / telefone: ${PHONE_DISPLAY}\n• Email: ${EMAIL}`,
      actions: [
        waAction(l),
        { label: 'Enviar email', href: `mailto:${EMAIL}` },
        formAction(l)
      ]
    }),
    process: () => ({
      text: 'O nosso ciclo tem quatro fases:\n1. Descobrir: compreender o negócio e os objetivos\n2. Desenhar: arquitetura, experiência e prioridades\n3. Construir: desenvolver, integrar e testar\n4. Entregar e evoluir: produção, formação e melhoria contínua'
    }),
    support: () => ({
      text: 'Sim. Depois da entrega podemos acompanhar as soluções com manutenção, monitorização, otimização e novas funcionalidades, num âmbito acordado consigo.'
    }),
    clients: () => ({
      text: 'Já trabalhámos com organizações como Project Direct, AMECC, EJEM, CACEP, MISAU e SITY, entre outras. Também ficámos em 2.º lugar no MISAU Digital Health Hackathon 2026.'
    }),
    languages: () => ({
      text: 'Atendemos em português e em inglês.'
    }),
    human: (l) => ({
      text: 'Claro. Fale diretamente com a nossa equipa no WhatsApp.',
      actions: [waAction(l)]
    }),
    thanks: () => ({
      text: 'De nada! Se precisar de mais alguma coisa, é só escrever.'
    }),
    bye: () => ({
      text: 'Até breve! Quando quiser, estamos por aqui.'
    })
  },

  en: {
    greeting: () => ({
      text: 'Hello! I am the SyncTechX assistant. I can help with software development, cybersecurity, automation and AI.\n\nPick a topic below or type your question. I also reply in Portuguese.'
    }),
    about: () => ({
      text: 'SyncTechX is a technology company based in Maputo, Mozambique, founded in 2024. We work in three areas: software development, cybersecurity, and automation, AI integration and optimisation. Building Software. Engineering Solutions.'
    }),
    services: (l) => ({
      text: 'We work in three areas:\n1. Software Development: web, mobile and desktop apps and platforms\n2. Cybersecurity: vulnerability assessment, penetration testing, hardening, and network and cloud security\n3. Automation and AI: process automation, integrations, AI solutions and optimisation\n\nWhich one interests you?',
      actions: [formAction(l)]
    }),
    software: (l) => ({
      text: 'We build custom software: web, mobile (Android and iOS) and desktop applications, management systems, portals and any type of platform. It is delivered tested, with documentation and source code.',
      actions: [formAction(l)]
    }),
    web: (l) => ({
      text: 'We build websites, web applications, online stores and portals that are fast, secure and responsive, using modern technologies such as React, Next.js and Node.js.',
      actions: [formAction(l)]
    }),
    mobile: (l) => ({
      text: 'We build Android and iOS apps connected to APIs and designed for your customers and teams.',
      actions: [formAction(l)]
    }),
    desktop: (l) => ({
      text: 'We build desktop applications and custom internal tools for your organisation’s daily operations.',
      actions: [formAction(l)]
    }),
    platforms: (l) => ({
      text: 'We build custom platforms: management systems, portals, dashboards, e-commerce, booking, education, health and more. Tell us what you need to manage.',
      actions: [formAction(l)]
    }),
    security: (l) => ({
      text: 'Our cybersecurity services include:\n• Vulnerability scanning and assessment\n• Penetration testing\n• Hardening and remediation\n• Network and cloud security\n\nEvery test is performed only with written authorisation and a defined scope.',
      actions: [formAction(l)]
    }),
    vulnscan: (l) => ({
      text: 'We scan and assess your systems, applications and infrastructure to find vulnerabilities, prioritise them by risk and recommend how to fix them. It is a good first step to understand your security posture.',
      actions: [formAction(l)]
    }),
    pentest: (l) => ({
      text: 'We run authorised penetration tests on web and mobile applications, APIs, networks and the external perimeter, simulating an attacker in a controlled way. You receive a report with the risks and recommendations.',
      actions: [formAction(l)]
    }),
    hardening: (l) => ({
      text: 'We do hardening and remediation: fixing configurations, access and controls, with an action plan and a retest to confirm the fixes.',
      actions: [formAction(l)]
    }),
    netsec: (l) => ({
      text: 'We handle network and cloud security: firewalls, segmentation, servers, cloud configuration and risk management.',
      actions: [formAction(l)]
    }),
    authorisation: (l) => ({
      text: 'Any vulnerability assessment or penetration test requires written authorisation from the system owner, a defined scope and agreed rules of engagement. Without these, we do not test.',
      actions: [formAction(l)]
    }),
    incident: (l) => ({
      text: 'If you suspect an incident, contact our team now. Meanwhile, do not delete files or logs, disconnect affected devices from the network and change important passwords from a safe device.',
      actions: [waAction(l, 'Hello SyncTechX! I suspect a security incident and need help.'), formAction(l)]
    }),
    automation: (l) => ({
      text: 'We automate repetitive tasks and workflows by connecting the systems you already use. Tell us which process is done by hand today.',
      actions: [formAction(l)]
    }),
    ai: (l) => ({
      text: 'We integrate artificial intelligence into your systems: chatbots, virtual assistants and smart features adapted to your case. Feasibility is assessed during discovery.',
      actions: [formAction(l)]
    }),
    integration: (l) => ({
      text: 'We connect systems through APIs: payments, ERP and other tools, so information flows without duplicated work. Tell us which systems you want to connect.',
      actions: [formAction(l)]
    }),
    optimisation: (l) => ({
      text: 'We review processes and systems to find bottlenecks and improve performance and efficiency, using automation or AI where it makes sense.',
      actions: [formAction(l)]
    }),
    pricing: (l) => ({
      text: 'Pricing depends on the scope and complexity of each project. We start with a 30-minute conversation to understand what you need, then prepare a proposal.',
      actions: [formAction(l), waAction(l, 'Hello SyncTechX! I would like to request a proposal.')]
    }),
    timeline: (l) => ({
      text: 'It depends on scope: a simple website takes less time than a custom platform, and the timeline for a security test or an automation depends on the systems involved. Timelines are set in the proposal.',
      actions: [waAction(l, 'Hello SyncTechX! I would like to know the timeline for my project.')]
    }),
    location: () => ({
      text: 'We are based in Maputo, Mozambique, and available for projects across the country and the region.'
    }),
    contact: (l) => ({
      text: `You can reach us by:\n• WhatsApp / phone: ${PHONE_DISPLAY}\n• Email: ${EMAIL}`,
      actions: [
        waAction(l),
        { label: 'Send an email', href: `mailto:${EMAIL}` },
        formAction(l)
      ]
    }),
    process: () => ({
      text: 'Our cycle has four stages:\n1. Discover: understand the business and goals\n2. Design: architecture, experience and priorities\n3. Build: develop, integrate and test\n4. Deliver and evolve: go live, training and continuous improvement'
    }),
    support: () => ({
      text: 'Yes. After delivery we can support the solutions with maintenance, monitoring, optimisation and new features, under a scope agreed with you.'
    }),
    clients: () => ({
      text: 'We have worked with organisations such as Project Direct, AMECC, EJEM, CACEP, MISAU and SITY, among others. We also placed 2nd at the MISAU Digital Health Hackathon 2026.'
    }),
    languages: () => ({
      text: 'We serve clients in Portuguese and English.'
    }),
    human: (l) => ({
      text: 'Of course. Talk directly to our team on WhatsApp.',
      actions: [waAction(l)]
    }),
    thanks: () => ({
      text: 'You are welcome! If you need anything else, just write.'
    }),
    bye: () => ({
      text: 'See you soon! We are here whenever you need us.'
    })
  }
};

const fallbackReply = (lang: Lang, userText: string): Reply => ({
  text:
    lang === 'pt'
      ? 'Não tenho a certeza de ter percebido bem. Para não lhe dar uma resposta errada, fale com a nossa equipa no WhatsApp (a sua mensagem segue já escrita) ou escolha um tema abaixo.'
      : 'I am not sure I understood that. So I do not give you a wrong answer, talk to our team on WhatsApp (your message is pre-filled) or pick a topic below.',
  actions: [
    {
      label: lang === 'pt' ? 'Continuar no WhatsApp' : 'Continue on WhatsApp',
      href: whatsappLink(userText),
      external: true
    }
  ]
});

/* ---------- suggested topics ---------- */

// Chips answer by intent id, so they never depend on keyword matching.
const TOPIC_LABELS: Record<Lang, Partial<Record<IntentId, string>>> = {
  pt: {
    services: 'Serviços', software: 'Software', security: 'Cibersegurança', automation: 'Automação',
    web: 'Web', mobile: 'Apps móveis', desktop: 'Desktop', platforms: 'Plataformas',
    vulnscan: 'Vulnerabilidades', pentest: 'Pentest', hardening: 'Hardening', netsec: 'Rede e cloud',
    authorisation: 'Autorização', ai: 'Integração de IA', integration: 'Integrações', optimisation: 'Otimização',
    pricing: 'Preços', contact: 'Contactos', timeline: 'Prazos', process: 'Como trabalhamos',
    support: 'Suporte', clients: 'Clientes', about: 'Sobre nós', location: 'Localização'
  },
  en: {
    services: 'Services', software: 'Software', security: 'Cybersecurity', automation: 'Automation',
    web: 'Web', mobile: 'Mobile apps', desktop: 'Desktop', platforms: 'Platforms',
    vulnscan: 'Vulnerabilities', pentest: 'Pentesting', hardening: 'Hardening', netsec: 'Network & cloud',
    authorisation: 'Authorisation', ai: 'AI integration', integration: 'Integrations', optimisation: 'Optimisation',
    pricing: 'Pricing', contact: 'Contact', timeline: 'Timelines', process: 'How we work',
    support: 'Support', clients: 'Clients', about: 'About us', location: 'Location'
  }
};

const DEFAULT_TOPICS: IntentId[] = ['software', 'security', 'automation', 'pricing', 'contact', 'clients'];

const FOLLOW_UPS: Partial<Record<IntentId, IntentId[]>> = {
  services: ['software', 'security', 'automation', 'pricing', 'contact'],
  software: ['web', 'mobile', 'desktop', 'platforms', 'pricing'],
  web: ['platforms', 'pricing', 'timeline', 'support'],
  mobile: ['web', 'pricing', 'timeline', 'support'],
  desktop: ['platforms', 'pricing', 'timeline', 'support'],
  platforms: ['integration', 'pricing', 'timeline', 'process'],
  security: ['vulnscan', 'pentest', 'hardening', 'netsec', 'authorisation'],
  vulnscan: ['pentest', 'hardening', 'authorisation', 'pricing'],
  pentest: ['authorisation', 'vulnscan', 'hardening', 'pricing'],
  hardening: ['vulnscan', 'netsec', 'pricing', 'contact'],
  netsec: ['vulnscan', 'hardening', 'pricing', 'contact'],
  authorisation: ['vulnscan', 'pentest', 'process', 'contact'],
  incident: ['hardening', 'vulnscan', 'contact'],
  automation: ['ai', 'integration', 'optimisation', 'pricing'],
  ai: ['automation', 'integration', 'optimisation', 'pricing'],
  integration: ['automation', 'ai', 'pricing', 'timeline'],
  optimisation: ['automation', 'ai', 'pricing', 'contact'],
  pricing: ['timeline', 'process', 'services', 'contact'],
  timeline: ['pricing', 'process', 'support', 'contact'],
  process: ['timeline', 'pricing', 'support', 'contact'],
  support: ['pricing', 'process', 'services', 'contact'],
  clients: ['services', 'about', 'pricing', 'contact'],
  about: ['services', 'clients', 'location', 'contact'],
  location: ['services', 'contact', 'about']
};

const UI = {
  pt: {
    title: 'Assistente SyncTechX',
    status: 'Respostas imediatas',
    placeholder: 'Escreva a sua pergunta...',
    send: 'Enviar',
    open: 'Abrir chat',
    close: 'Fechar chat',
    reset: 'Reiniciar conversa',
    switchLang: 'Switch to English',
    teaser: 'Precisa de ajuda?',
    teaserSub: 'Software, segurança e IA.',
    dismiss: 'Dispensar',
    topics: 'Temas sugeridos',
    typing: 'A escrever',
    latest: 'Ir para a última mensagem',
    wa: 'Falar com uma pessoa no WhatsApp'
  },
  en: {
    title: 'SyncTechX Assistant',
    status: 'Instant replies',
    placeholder: 'Type your question...',
    send: 'Send',
    open: 'Open chat',
    close: 'Close chat',
    reset: 'Restart conversation',
    switchLang: 'Mudar para português',
    teaser: 'Need a hand?',
    teaserSub: 'Software, security and AI.',
    dismiss: 'Dismiss',
    topics: 'Suggested topics',
    typing: 'Typing',
    latest: 'Jump to latest message',
    wa: 'Talk to a person on WhatsApp'
  }
} as const;

const greetingMessage = (): Message => ({
  id: 0,
  from: 'bot',
  text: ANSWERS.pt.greeting('pt').text,
  time: Date.now()
});

/* ---------- styles ---------- */

const STYLES = `
@keyframes stx-panel { from { opacity: 0; transform: translateY(16px) scale(.97) } to { opacity: 1; transform: none } }
@keyframes stx-sheet { from { transform: translateY(100%) } to { transform: none } }
@keyframes stx-msg { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
@keyframes stx-dot { 0%, 60%, 100% { transform: none; opacity: .35 } 30% { transform: translateY(-4px); opacity: 1 } }
.stx-panel { animation: stx-panel .22s cubic-bezier(.2,.8,.2,1) both; transform-origin: bottom right }
.stx-sheet { animation: stx-sheet .28s cubic-bezier(.2,.8,.2,1) both }
.stx-msg { animation: stx-msg .2s ease-out both }
.stx-dot { animation: stx-dot 1.1s ease-in-out infinite }
.stx-noscroll { scrollbar-width: none }
.stx-noscroll::-webkit-scrollbar { display: none }
.stx-root button, .stx-root a { -webkit-tap-highlight-color: transparent }
.stx-root button:focus-visible, .stx-root a:focus-visible { outline: 2px solid #6f8dff; outline-offset: 2px }
@media (prefers-reduced-motion: reduce) {
  .stx-panel, .stx-sheet, .stx-msg, .stx-dot { animation: none }
}
`;

/* ---------- component ---------- */

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('pt');
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [unread, setUnread] = useState(false);
  const [atBottom, setAtBottom] = useState(true);
  const [restored, setRestored] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [greetingMessage()]);

  const isMobile = useMediaQuery(MOBILE_QUERY);

  const nextId = useRef(1);
  const openRef = useRef(open);
  const replyTimer = useRef<number>();
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  openRef.current = open;

  const ui = UI[lang];
  const hasUserMessage = messages.some((m) => m.from === 'user');
  const lastTopic = [...messages].reverse().find((m) => m.from === 'bot')?.topic;
  const topics = (lastTopic && FOLLOW_UPS[lastTopic]) || DEFAULT_TOPICS;

  // Restore the conversation after a reload or page change (same tab only).
  // Done in an effect so server-rendered markup (e.g. Next.js) still matches.
  useEffect(() => {
    let savedLang: Lang | null = null;
    try {
      const saved = JSON.parse(storage.get(STORAGE_KEY) ?? 'null');
      if (saved && Array.isArray(saved.messages) && saved.messages.length) {
        const list = saved.messages as Message[];
        // A reload can interrupt a pending reply, so drop an unanswered question.
        const clean = list[list.length - 1].from === 'user' ? list.slice(0, -1) : list;
        setMessages(clean);
        nextId.current = Math.max(...clean.map((m) => m.id)) + 1;
        if (saved.lang === 'pt' || saved.lang === 'en') savedLang = saved.lang;
      }
    } catch {
      /* ignore corrupted data */
    }
    setLang(savedLang ?? (navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt'));
    setRestored(true);
  }, []);

  useEffect(() => {
    if (restored) storage.set(STORAGE_KEY, JSON.stringify({ lang, messages: messages.slice(-40) }));
  }, [restored, lang, messages]);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  // Teaser: shown once per session, then hides itself.
  useEffect(() => {
    if (storage.get(TEASER_KEY)) return;
    let hide: number | undefined;
    const show = window.setTimeout(() => {
      if (openRef.current) return;
      setTeaser(true);
      storage.set(TEASER_KEY, '1');
      hide = window.setTimeout(() => setTeaser(false), 12000);
    }, 5000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  const scrollToLatest = (behavior: ScrollBehavior = 'smooth') => {
    const list = listRef.current;
    list?.scrollTo({ top: list.scrollHeight, behavior });
  };

  // Jump straight to the end on open.
  useEffect(() => {
    if (open) scrollToLatest('auto');
  }, [open]);

  // On new content, keep the start of a long reply in view instead of skipping past it.
  useEffect(() => {
    const list = listRef.current;
    if (!open || !list) return;
    const rows = list.querySelectorAll<HTMLElement>('[data-msg]');
    const last = rows[rows.length - 1];
    if (!typing && last && last.offsetHeight > list.clientHeight - 24) {
      list.scrollTo({ top: last.offsetTop - 12, behavior: 'smooth' });
    } else {
      scrollToLatest();
    }
  }, [messages, typing]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    chipsRef.current?.scrollTo({ left: 0 });
  }, [lastTopic, lang]);

  // Opening: clear badges and focus. On phones, do not pop the keyboard up unasked.
  useEffect(() => {
    if (!open) return;
    setTeaser(false);
    setUnread(false);
    const t = window.setTimeout(() => {
      if (window.matchMedia(MOBILE_QUERY).matches) panelRef.current?.focus();
      else inputRef.current?.focus();
    }, 80);
    return () => window.clearTimeout(t);
  }, [open]);

  const close = () => {
    setOpen(false);
    window.setTimeout(() => launcherRef.current?.focus({ preventScroll: true }), 0);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Mobile: lock the page behind, and size the sheet to the visible area so the
  // on-screen keyboard never covers the input (needed on iOS Safari).
  useEffect(() => {
    if (!open || !isMobile) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const viewport = window.visualViewport;
    const fit = () => {
      const panel = panelRef.current;
      if (!panel || !viewport) return;
      panel.style.height = `${viewport.height}px`;
      panel.style.top = `${viewport.offsetTop}px`;
      scrollToLatest('auto');
    };
    fit();
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);

    return () => {
      document.body.style.overflow = previousOverflow;
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      panelRef.current?.style.removeProperty('height');
      panelRef.current?.style.removeProperty('top');
    };
  }, [open, isMobile]);

  // Auto-grow the text box up to about four lines.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input, open]);

  const push = (m: Omit<Message, 'id' | 'time'>) => {
    const message = { ...m, id: nextId.current++, time: Date.now() };
    setMessages((prev) => [...prev, message]);
  };

  const respond = (userText: string, reply: Reply, topic?: IntentId) => {
    push({ from: 'user', text: userText });
    setTyping(true);
    const delay = 450 + Math.min(reply.text.length * 4, 700);
    replyTimer.current = window.setTimeout(() => {
      setTyping(false);
      push({ from: 'bot', text: reply.text, actions: reply.actions, topic });
      if (!openRef.current) setUnread(true);
    }, delay);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;

    const detected = detectLang(text, lang);
    setLang(detected);
    setInput('');

    const intent = isTooComplex(text) ? null : matchIntent(text);
    respond(
      text,
      intent ? ANSWERS[detected][intent](detected) : fallbackReply(detected, text),
      intent ?? undefined
    );
  };

  const pickTopic = (id: IntentId) => {
    if (typing) return;
    respond(TOPIC_LABELS[lang][id] ?? id, ANSWERS[lang][id](lang), id);
  };

  const reset = () => {
    window.clearTimeout(replyTimer.current);
    setTyping(false);
    setInput('');
    setMessages([greetingMessage()]);
    nextId.current = 1;
  };

  const onInputKey = (e: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  // Keep keyboard focus inside the full-screen sheet on mobile.
  const trapFocus = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!isMobile || e.key !== 'Tab') return;
    const items = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea'
    );
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // In-page links: close the chat first, then scroll to the section.
  const followAnchor = (e: ReactMouseEvent, href: string) => {
    const target = document.getElementById(href.slice(1));
    setOpen(false);
    if (!target) return; // let the browser handle the hash (e.g. section on another view)
    e.preventDefault();
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(window.history.state, '', href);
    }, 60);
  };

  const headerButton =
    'grid h-10 min-w-10 place-items-center rounded-xl text-white/75 transition-colors hover:bg-white/10 hover:text-white';

  return (
    <div className="stx-root">
      <style>{STYLES}</style>

      {/* Teaser */}
      {teaser && !open && (
        <div className="stx-panel fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-4 z-50 flex max-w-[calc(100vw-2rem)] items-start gap-2 rounded-2xl rounded-br-md border border-[#101114]/10 bg-white py-2 pl-4 pr-2 text-[#101114] shadow-xl shadow-black/15 sm:right-6">
          <button type="button" onClick={() => setOpen(true)} className="py-1 text-left">
            <span className="block text-sm font-semibold">{ui.teaser}</span>
            <span className="block text-xs text-[#101114]/60">{ui.teaserSub}</span>
          </button>
          <button
            type="button"
            aria-label={ui.dismiss}
            onClick={() => setTeaser(false)}
            className="grid h-8 w-8 place-items-center rounded-lg text-[#101114]/45 hover:bg-[#101114]/5 hover:text-[#101114]"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Panel: full-screen sheet on mobile, floating card on desktop */}
      {open && (
        <div
          ref={panelRef}
          id="stx-chat-panel"
          role="dialog"
          aria-modal={isMobile}
          aria-label={ui.title}
          tabIndex={-1}
          lang={lang === 'pt' ? 'pt-PT' : 'en-GB'}
          onKeyDown={trapFocus}
          className={`fixed z-[60] flex flex-col overflow-hidden bg-[#f3f5f8] outline-none ${
            isMobile
              ? 'stx-sheet left-0 top-0 h-[100dvh] w-full'
              : 'stx-panel bottom-[5.75rem] right-6 h-[min(640px,calc(100dvh-7.5rem))] w-[400px] max-w-[calc(100vw-3rem)] rounded-3xl border border-[#101114]/15 shadow-2xl shadow-black/30'
          }`}
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between gap-3 bg-[#101114] py-3 pl-4 pr-2 text-white pt-[max(0.75rem,env(safe-area-inset-top))]">
            <div className="flex min-w-0 items-center gap-3">
              <div className="display relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#1b4fff] text-lg font-semibold tracking-[-.05em]">
                SX
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#101114] bg-emerald-400" />
              </div>
              <div className="min-w-0">
                <div className="display truncate text-lg font-semibold leading-tight tracking-[-.05em]">
                  SyncTech<span className="text-[#5c7fff]">X</span>
                </div>
                <div className="truncate text-xs text-white/60">{ui.status}</div>
              </div>
            </div>

            <div className="flex shrink-0 items-center">
              <button
                type="button"
                aria-label={ui.switchLang}
                title={ui.switchLang}
                onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
                className={`${headerButton} mono px-2 text-xs font-semibold`}
              >
                {lang === 'pt' ? 'EN' : 'PT'}
              </button>
              {hasUserMessage && (
                <button type="button" aria-label={ui.reset} title={ui.reset} onClick={reset} className={headerButton}>
                  <RotateCcw size={17} />
                </button>
              )}
              <button type="button" aria-label={ui.close} title={ui.close} onClick={close} className={headerButton}>
                {isMobile ? <ChevronDown size={22} /> : <X size={19} />}
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="relative min-h-0 flex-1">
            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              onScroll={(e) => {
                const el = e.currentTarget;
                setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 80);
              }}
              className="relative h-full space-y-4 overflow-y-auto overscroll-contain px-4 py-5"
            >
              {messages.map((m) => {
                const mine = m.from === 'user';
                // Until the visitor writes, the greeting follows the language switch.
                const text = m.id === 0 && !hasUserMessage ? ANSWERS[lang].greeting(lang).text : m.text;

                return (
                  <div key={m.id} data-msg className={`stx-msg flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[86%] whitespace-pre-line break-words rounded-2xl px-4 py-3 text-[15px] leading-relaxed sm:text-sm sm:leading-relaxed ${
                        mine
                          ? 'rounded-br-md bg-[#1b4fff] text-white'
                          : 'rounded-bl-md border border-[#101114]/10 bg-white text-[#101114]/85 shadow-sm'
                      }`}
                    >
                      {text}
                    </div>

                    {m.actions && m.actions.length > 0 && (
                      <div className="mt-2 flex max-w-[92%] flex-wrap gap-2">
                        {m.actions.map((a, i) => (
                          <a
                            key={a.label}
                            href={a.href}
                            target={a.external ? '_blank' : undefined}
                            rel={a.external ? 'noopener noreferrer' : undefined}
                            onClick={(e) => {
                              if (a.href.startsWith('#')) followAnchor(e, a.href);
                            }}
                            className={`btn-press inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-[13px] font-semibold transition-colors ${
                              i === 0
                                ? 'border-[#101114] bg-[#101114] text-white hover:border-[#1b4fff] hover:bg-[#1b4fff]'
                                : 'border-[#101114]/20 bg-white text-[#101114] hover:border-[#1b4fff] hover:text-[#1b4fff]'
                            }`}
                          >
                            {a.label}
                            <ArrowUpRight size={14} />
                          </a>
                        ))}
                      </div>
                    )}

                    <time className="mono mt-1 px-1 text-[10px] text-[#101114]/45">
                      {formatTime(m.time, lang)}
                    </time>
                  </div>
                );
              })}

              {typing && (
                <div className="stx-msg flex items-start" role="status" aria-label={ui.typing}>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[#101114]/10 bg-white px-4 py-4 shadow-sm">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="stx-dot h-1.5 w-1.5 rounded-full bg-[#1b4fff]"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {!atBottom && (
              <button
                type="button"
                aria-label={ui.latest}
                onClick={() => scrollToLatest()}
                className="absolute bottom-3 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-[#101114]/15 bg-white text-[#101114] shadow-lg hover:text-[#1b4fff]"
              >
                <ChevronDown size={18} />
              </button>
            )}
          </div>

          {/* Suggested topics: swipe on mobile, wrap on desktop */}
          <div
            ref={chipsRef}
            role="group"
            aria-label={ui.topics}
            className={`stx-noscroll flex shrink-0 gap-2 px-4 pb-3 pt-1 ${
              isMobile ? 'overflow-x-auto overscroll-x-contain' : 'flex-wrap'
            }`}
          >
            {topics.map((id) => (
              <button
                key={id}
                type="button"
                disabled={typing}
                onClick={() => pickTopic(id)}
                className="btn-press min-h-10 shrink-0 whitespace-nowrap rounded-full border border-[#101114]/15 bg-white px-4 text-[13px] font-medium text-[#101114]/80 transition-colors [@media(hover:hover)]:hover:border-[#1b4fff] [@media(hover:hover)]:hover:text-[#1b4fff] disabled:opacity-50 sm:min-h-9 sm:px-3.5 sm:text-xs"
              >
                {TOPIC_LABELS[lang][id]}
              </button>
            ))}
          </div>

          {/* Composer */}
          <div className="shrink-0 border-t border-[#101114]/10 bg-white px-3 pt-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 rounded-3xl border border-[#101114]/15 bg-[#f3f5f8] p-1.5 transition focus-within:border-[#1b4fff] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1b4fff]/10"
            >
              {/* 16px on mobile stops iOS from zooming into the field */}
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKey}
                placeholder={ui.placeholder}
                aria-label={ui.placeholder}
                enterKeyHint="send"
                maxLength={MAX_INPUT}
                className="m-0 min-w-0 flex-1 resize-none border-0 bg-transparent px-3 py-2 text-base leading-6 text-[#101114] outline-none placeholder:text-[#101114]/45 sm:text-sm sm:leading-6"
              />
              <button
                type="submit"
                aria-label={ui.send}
                disabled={!input.trim() || typing}
                // Keeps the phone keyboard open after tapping send.
                onPointerDown={(e) => e.preventDefault()}
                className="btn-press grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#1b4fff] text-white transition-colors hover:bg-[#101114] disabled:cursor-not-allowed disabled:bg-[#101114]/10 disabled:text-[#101114]/35"
              >
                <ArrowUp size={19} />
              </button>
            </form>

            {input.length > MAX_INPUT - 80 && (
              <div className="mono mt-1 pr-2 text-right text-[10px] text-[#101114]/50">
                {input.length}/{MAX_INPUT}
              </div>
            )}

            {/* Human handoff */}
            <a
              href={waAction(lang).href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex min-h-9 items-center justify-center gap-1.5 rounded-lg text-xs font-medium text-[#101114]/60 transition-colors hover:text-[#1b4fff]"
            >
              {ui.wa}
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      )}

      {/* Launcher (hidden behind the full-screen sheet on mobile) */}
      {!(open && isMobile) && (
        <button
          ref={launcherRef}
          type="button"
          aria-label={open ? ui.close : ui.open}
          aria-expanded={open}
          aria-controls={open ? 'stx-chat-panel' : undefined}
          onClick={() => setOpen(!open)}
          className="btn-press fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-50 grid h-14 w-14 place-items-center rounded-2xl bg-[#1b4fff] text-white shadow-xl shadow-[#1b4fff]/30 transition-colors hover:bg-[#101114] sm:right-6"
        >
          {open ? <ChevronDown size={24} /> : <MessageCircle size={24} />}
          {!open && unread && (
            <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
          )}
        </button>
      )}
    </div>
  );
}