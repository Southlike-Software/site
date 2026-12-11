import { home } from "./home";
import { niches } from "./niches";

/**
 * Páginas que a copy nova não reescreve. O texto vem do site atual (/sobre,
 * /obrigado, /blog), só com as correções pedidas: consulta de 30 minutos,
 * mercado nacional, sem imobiliárias.
 */

export const sobre = {
  seo: {
    title: "Sobre — Southlike Software",
    description:
      "Quem somos, como trabalhamos e por que priorizamos resultado acima de tudo. Conheça o fundador e a abordagem da Southlike.",
  },
  hero: {
    title: "Sobre a Southlike",
    paragraphs: [
      "Fundada por Marcus Quirino, engenheiro de software com experiência em sistemas mission-critical na ADP Brasil Labs — um dos maiores provedores de tecnologia de RH e folha de pagamento do mundo.",
      "A mesma disciplina, segurança e rigor técnico que aplico em sistemas enterprise, agora a serviço de quem já vende pela internet.",
    ],
  },
  mission: {
    title: "Nossa missão",
    lead: "Democratizar o acesso à automação inteligente para empresas que querem escalar com eficiência.",
    paragraphs: [
      "Acreditamos que IA não deveria ser exclusividade de grandes corporações. Toda empresa que lida com leads, atendimento e processos repetitivos pode — e deveria — automatizar o que toma tempo e foco da equipe.",
      "Nosso modelo é simples: consulta gratuita, diagnóstico honesto, implementação sob medida. Sem promessas exageradas, sem marketing inflado. Resultado mensurável ou seu dinheiro de volta.",
    ],
  },
  approach: {
    title: "Nossa abordagem",
    items: [
      {
        title: "Parceiro estratégico",
        text: "Não somos instaladores de chatbot. Auditamos sua operação, criamos um roadmap de IA e implementamos sistemas completos.",
      },
      {
        title: "Sistemas completos",
        text: "Captação + qualificação + CRM + dashboards. Tudo integrado, funcionando junto, gerando dados acionáveis.",
      },
      {
        title: "Transparência total",
        text: "Precificação honesta, comunicação direta, escopo claro. Você sempre sabe o que está sendo feito e por quê.",
      },
    ],
  },
  cta: {
    title: "Vamos conversar?",
    text: "Agende 30 minutos comigo. Sem compromisso, sem pressão — só uma conversa honesta sobre como IA pode ajudar seu negócio.",
    calLabel: "Agendar consulta de 30 minutos",
    whatsappLabel: "Falar no WhatsApp",
  },
};

/**
 * /servicos: a página antiga listava serviços genéricos (auditoria, chatbot…),
 * que não combinam com o novo posicionamento. Ela agora é o resumo dos pacotes
 * por nicho, montado só com texto da copy nova.
 */
export const servicos = {
  seo: {
    title: "Serviços — Southlike Software",
    description:
      "Atendimento no WhatsApp, qualificação de leads e recuperação de vendas com IA, em pacotes para clínicas, e-commerce, agências e produtos digitais.",
  },
  title: "Serviços",
  intro: home.solution.text,
  nichesTitle: home.solution.nichesTitle,
  niches: niches.map((n) => {
    const card = home.solution.cards.find((c) => c.slug === n.slug)!;
    return {
      slug: n.slug,
      name: n.name,
      title: card.title,
      text: card.text,
      cta: card.cta,
      href: card.href,
      packages: n.offer.packages,
    };
  }),
  includesTitle: home.offer.includesTitle,
  includes: home.offer.includes,
  model: home.offer.intro,
};

export const obrigado = {
  seo: { title: "Obrigado — Southlike Software" },
  title: "Obrigado pelo contato",
  stepsTitle: "Próximos passos:",
  steps: [
    "Você receberá uma mensagem via WhatsApp em até 2 horas úteis",
    "Agendaremos uma conversa de 30 minutos",
    "Se houver alinhamento, iniciamos a implementação",
  ],
  /** rich */
  speedUp: "Quer acelerar? [Agende direto pelo Cal.com](cal).",
  back: "Voltar ao site",
};

export const blog = {
  seo: {
    title: "Blog — Southlike Software",
    description:
      "Artigos sobre automação com IA, integração com CRM, qualificação de leads e estratégias para crescer com tecnologia.",
  },
  title: "Blog",
  intro: "Ideias práticas sobre automação, IA e crescimento de negócios.",
  empty: "Artigos em breve. Enquanto isso, veja nossos serviços.",
  back: "Voltar ao blog",
  archiveLabel: "Arquivo",
  archiveNotice:
    "Este artigo é de quando a Southlike atendia imobiliárias. Hoje trabalhamos com clínicas, e-commerce, agências e produtos digitais.",
};

export const privacidade = {
  seo: {
    title: "Política de Privacidade — Southlike Software",
    description:
      "Como a Southlike Software coleta, usa e protege os dados pessoais de quem navega neste site e entra em contato, conforme a LGPD.",
  },
};

export const naoEncontrada = {
  seo: { title: "Página não encontrada — Southlike Software" },
  title: "Página não encontrada",
  text: "Este endereço não existe ou mudou de lugar.",
  back: "Voltar para o início",
};

/** Título e texto do bloco de contato nas páginas sem CTA próprio (serviços, sobre, blog…). */
export const contatoPadrao = home.cta;
