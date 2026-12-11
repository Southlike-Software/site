import { PRICE_PLACEHOLDER } from "../config/site";
import type { HomeContent } from "./types";

export const home: HomeContent = {
  seo: {
    title: "IA para quem já vende pela internet | Southlike Software",
    description:
      "WhatsApp, qualificação de leads e recuperação de vendas com IA para clínicas, e-commerce, agências e produtos digitais. Consulta gratuita de 30 minutos.",
    ogTitle: "Automação com IA para quem já vende pela internet",
    ogDescription:
      "Sistemas completos de atendimento, qualificação e recuperação de vendas para clínicas, e-commerce, agências e produtos digitais. Código próprio e suporte direto do fundador.",
  },

  hero: {
    eyebrow: "Southlike Software",
    h1: "Automação com IA para quem já vende pela internet",
    subhead:
      "Construímos atendimento no WhatsApp, qualificação de leads e recuperação de vendas para clínicas, e-commerce, agências e produtos digitais. Sistemas completos, com código próprio e suporte direto do fundador.",
    ctas: [
      { label: "Agendar consulta gratuita", note: "30 minutos", target: "cal" },
      { label: "Falar no WhatsApp", target: "whatsapp" },
      { label: "Ver como funciona", target: "how" },
    ],
    trust: [
      "Consulta 100% gratuita",
      "30 minutos",
      "Suporte direto do fundador",
      "Garantia de 30 dias",
    ],
  },

  problem: {
    title: "Sua operação já vende online. O que trava é o que acontece depois do clique.",
    paragraphs: [
      "O anúncio, o Instagram e o site trazem conversa todos os dias. O que falta é um sistema que responda na hora, qualifique com critério e devolva para a sua equipe só o que está pronto para fechar.",
    ],
    listIntro: "Se isso soa familiar, você está no lugar certo:",
    items: [
      {
        lead: "O lead chega e espera.",
        text: "Fora do horário, no almoço ou no pico de demanda, a mensagem fica sem resposta. Quando alguém retoma, a pessoa já falou com outro.",
      },
      {
        lead: "A equipe faz trabalho de sistema.",
        text: "Copiar conversa para o CRM, atualizar status, disparar lembrete e caçar carrinho abandonado tomam o tempo de quem deveria atender e vender.",
      },
      {
        lead: "A ferramenta isolada não resolve.",
        text: "Um chatbot no WhatsApp, sem agenda, sem CRM e sem visão do funil, só empurra a bagunça de um lugar para o outro.",
      },
    ],
    closing:
      "Não vendemos um widget para colocar no site. Montamos o fluxo completo: captação, atendimento, qualificação, handoff e acompanhamento.",
  },

  solution: {
    title: "O que a Southlike constrói",
    text: "Um sistema sob medida para o jeito como você já vende: no WhatsApp, no checkout, na agenda da clínica ou no funil da agência. A IA atende e qualifica; a sua equipe entra quando o caso pede pessoa. Os dados ficam nos sistemas que você já usa.",
    nichesTitle: "Quatro frentes, um mesmo padrão de entrega",
    cards: [
      {
        slug: "clinicas",
        niche: "Clínicas",
        title: "Recepcionista com IA para clínicas",
        text: "Atende no WhatsApp, agenda consultas e reforça a presença na cadeira — com cuidado de LGPD desde o desenho.",
        cta: "Ver solução para clínicas",
        href: "/clinicas",
      },
      {
        slug: "ecommerce",
        niche: "E-commerce",
        title: "Atendimento e recuperação de carrinho",
        text: "Tira dúvida de produto, informa pedido e retoma o carrinho abandonado, integrado à Nuvemshop ou à Shopify.",
        cta: "Ver solução para e-commerce",
        href: "/ecommerce",
      },
      {
        slug: "agencias",
        niche: "Agências",
        title: "SDR de IA para agências de tráfego e marketing",
        text: "Responde o lead na hora, qualifica com o seu critério e passa o bastão para o closer, com registro no CRM.",
        cta: "Ver solução para agências",
        href: "/agencias",
      },
      {
        slug: "produtos-digitais",
        niche: "Produtos digitais",
        title: "Qualificação e recuperação de checkout",
        text: "Atende o interesse no lançamento ou no perpétuo e recupera quem começou a comprar e não terminou — no Hotmart, na Kiwify e no seu funil.",
        cta: "Ver solução para produtos digitais",
        href: "/produtos-digitais",
      },
    ],
  },

  why: {
    label: "Por que a Southlike",
    title: "O que nos diferencia",
    items: [
      {
        title: "Código próprio",
        text: "Sem dependência de plataformas no-code frágeis. Soluções construídas com código que você controla, com espaço para crescer junto com o volume da operação.",
      },
      {
        title: "Sistemas completos",
        text: "Não instalamos chatbots e vamos embora. Criamos o conjunto que precisa funcionar junto: captação, qualificação, CRM e dashboards.",
      },
      {
        title: "Suporte direto do fundador",
        text: "Você fala com quem desenha e implementa. Sem fila de account, sem script de call center.",
      },
      {
        title: "Background enterprise",
        text: "A Southlike foi fundada por Marcus Quirino, engenheiro de software com experiência em sistemas mission-critical na ADP Brasil Labs — um dos maiores provedores de tecnologia de RH e folha de pagamento do mundo. A mesma disciplina, segurança e rigor técnico, agora a serviço de quem já vende pela internet.",
      },
    ],
  },

  how: {
    label: "Como funciona",
    title: "Três etapas para sair da conversa e entrar em operação",
    steps: [
      {
        title: "Conversa",
        note: "consulta gratuita de 30 minutos",
        text: "Entendemos o seu negócio, os canais de venda, as ferramentas que você já usa e o que precisa melhorar primeiro. Sem compromisso e sem pressão.",
      },
      {
        title: "Diagnóstico",
        text: "Mapeamos o fluxo atual, os pontos em que lead, paciente ou pedido esfriam, e devolvemos um plano de implementação com escopo e investimento claros.",
      },
      {
        title: "Implementação",
        text: "Construímos, integramos ao que você já usa e colocamos no ar com a sua equipe. Depois seguimos no suporte e na otimização contínua.",
      },
    ],
  },

  integrations: {
    title: "As ferramentas que você já usa, conversando entre si",
    disclaimer: "Estas são integrações — não logos de clientes.",
    groups: [
      { label: "Conversas", items: ["WhatsApp Business"] },
      { label: "Clínicas", items: ["Feegow", "iClinic", "Google Agenda"] },
      { label: "E-commerce", items: ["Nuvemshop", "Shopify"] },
      { label: "Agências e CRM", items: ["RD Station", "Pipedrive", "HubSpot", "Kommo"] },
      { label: "Produtos digitais", items: ["Hotmart", "Kiwify"] },
    ],
    closing:
      "Não encontrou a sua ferramenta? Na consulta a gente avalia a integração com o que já está na sua operação.",
  },

  offer: {
    title: "Implementação sob medida, com valor de entrada claro",
    intro:
      "Cada operação é diferente, então o escopo sai do diagnóstico — não de uma tabela genérica. O modelo comercial é um retainer mensal, alinhado ao que foi combinado: sem taxa escondida, sem cobrança por lead e sem markup inflado.",
    priceLine: `**A partir de ${PRICE_PLACEHOLDER}/mês**, conforme o nicho e o pacote escolhido. O valor exato entra na proposta, depois da consulta gratuita.`,
    includesTitle: "O que entra na entrega:",
    includes: [
      "Implementação completa e personalizada",
      "Integração com as ferramentas combinadas no escopo",
      "Suporte direto do fundador",
      "Treinamento da equipe",
      "Otimização contínua com base nos dados da operação",
    ],
    closing:
      "Os pacotes de cada nicho — com o respectivo “a partir de” — estão nas páginas de clínicas, e-commerce, agências e produtos digitais.",
  },

  founding: {
    title: "Condições de early adopter para os primeiros clientes",
    intro:
      "Estamos selecionando os primeiros clientes deste posicionamento para uma parceria Founding Partner. Como early adopter, você recebe condições diferenciadas em troca de um depoimento honesto sobre o que funcionou — e o que não funcionou.",
    bullets: [
      "Preço reduzido durante toda a parceria",
      "Acesso direto ao fundador",
      "Influência no desenvolvimento do que vamos construir em seguida",
    ],
    closing:
      "Se fizer sentido para o seu momento, falamos disso na consulta. Sem vaga inventada e sem pressão.",
    proofTitle: "Espaço reservado para prova social",
    proof: [
      {
        tag: "[DEPOIMENTO]",
        text: "nome, cargo, empresa e declaração real, quando houver autorização",
      },
      {
        tag: "[CASE]",
        text: "contexto, o que foi implementado e resultado mensurável, quando houver dados reais",
      },
    ],
  },

  guarantees: {
    title: "Compromissos concretos, como já praticamos hoje",
    items: [
      {
        title: "Garantia de 30 dias",
        text: "Se em 30 dias o sistema não estiver funcionando conforme prometido, cancelamento imediato com reembolso integral.",
      },
      {
        title: "Entrega no prazo",
        text: "Se ultrapassarmos o prazo acordado no escopo, o trabalho extra é por nossa conta — sem custo adicional.",
      },
    ],
  },

  faq: [
    {
      q: "A consulta é realmente gratuita? Quanto tempo dura?",
      a: "Sim. São 30 minutos, online, para entender a sua operação e ver se há encaixe. Você pode agendar em [cal.com/southlike](cal), escrever no [WhatsApp](whatsapp) ou deixar seus dados no [formulário](formulario).",
    },
    {
      q: "Vocês atendem só no Rio Grande do Sul?",
      a: "Não. Atendemos empresas em todo o Brasil. A conversa, o diagnóstico e a implementação são remotos.",
    },
    {
      q: "Preciso trocar de plataforma, CRM ou sistema de gestão?",
      a: "Em geral, não. O ponto de partida é integrar o que você já usa. Se alguma ferramenta não tiver encaixe técnico, isso entra transparente no diagnóstico, antes de qualquer proposta.",
    },
    {
      q: "Quanto custa?",
      a: `Depende do escopo. Trabalhamos com retainer mensal, a partir de ${PRICE_PLACEHOLDER}/mês, com proposta fechada depois da consulta gratuita. Sem cobrança por lead e sem taxa escondida.`,
    },
    {
      q: "A Southlike só instala um chatbot de WhatsApp?",
      a: "Não. O WhatsApp costuma ser o canal principal, mas a entrega é um sistema: atendimento, qualificação, integração e acompanhamento. Chatbot solto, sem o resto do fluxo, não é o que fazemos.",
    },
    {
      q: "Vocês já têm cases publicados?",
      a: "Ainda estamos reunindo os primeiros clientes deste posicionamento, inclusive no programa Founding Partner. Não publicamos depoimento, número ou nome de cliente que não existam. Quando houver autorização e dado real, eles entram aqui: [DEPOIMENTO] e [CASE].",
    },
  ],

  cta: {
    title: "Pronto para colocar a operação no piloto automático — no que for repetitivo?",
    text: "Agende uma conversa gratuita de 30 minutos. Vamos entender como você já vende pela internet e mostrar onde a automação com IA pode gerar resultado primeiro.",
    calLabel: "Agendar consulta de 30 minutos",
    whatsappLabel: "Falar agora no WhatsApp",
    formLead: "Ou deixe seus dados no formulário.",
    formPromise: "Retorno em até 2 horas úteis via WhatsApp.",
  },
};
