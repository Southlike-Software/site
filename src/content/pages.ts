import { home } from "./home";
import { niches } from "./niches";
import type { ClosingCta, Item } from "./types";

/** Páginas de apoio: sobre, serviços, obrigado, blog, privacidade e 404. */

export const sobre = {
  seo: {
    title: "Sobre a Southlike Software | Automação com IA",
    description:
      "A Southlike Software é uma empresa brasileira de software que constrói automação com IA para quem já vende online. Veja como trabalhamos.",
  },
  title: "Engenharia de missão crítica, a serviço de quem vende online.",
  paragraphs: [
    "A Southlike Software é uma empresa brasileira de software. Construímos automação com IA para clínicas, e-commerce, agências e produtos digitais, em todo o Brasil, com trabalho 100% remoto.",
    "Levamos o rigor de sistemas de missão crítica a um problema simples de explicar: responder rápido, qualificar bem e não deixar venda parada.",
  ],
  principlesTitle: "Como trabalhamos",
  principles: [
    {
      title: "Parceiro, não instalador",
      text: "Olhamos a operação inteira antes de escrever uma linha de código.",
    },
    {
      title: "Tudo integrado",
      text: "Atendimento, CRM e painel conversando entre si.",
    },
    {
      title: "Conta clara",
      text: "Escopo, prazo e valor definidos antes de começar.",
    },
  ] satisfies Item[],
  cta: {
    title: "Quer conversar com a gente?",
    text: "30 minutos, sem custo e sem pressão.",
  } satisfies ClosingCta,
};

/** /servicos: os dois pacotes de cada nicho, numa página só. */
export const servicos = {
  seo: {
    title: "Serviços de automação com IA no WhatsApp | Southlike",
    description:
      "Pacotes de automação com IA para clínicas, e-commerce, agências e produtos digitais: atendimento no WhatsApp, qualificação de leads e recuperação de vendas.",
  },
  title: "O que entregamos",
  intro: "Um sistema por tipo de operação, dois pacotes em cada.",
  niches: niches.map((n) => {
    const card = home.niches.cards.find((c) => c.slug === n.slug)!;
    return { ...card, packages: n.packages };
  }),
  includes:
    "Em todos os pacotes: implementação sob medida, integração com as ferramentas do escopo, treinamento da equipe, suporte direto e ajuste contínuo.",
  linkLabel: "Ver detalhes",
};

export const obrigado = {
  seo: { title: "Recebemos seus dados | Southlike Software" },
  title: "Recebemos seus dados.",
  stepsTitle: "O que acontece agora",
  steps: [
    "Em até 2 horas úteis a gente entra em contato.",
    "Marcamos uma conversa de 30 minutos.",
    "Se houver encaixe, você recebe um plano com escopo, prazo e valor.",
  ],
  /** rich */
  speedUp: "Com pressa? [Agende agora](cal).",
  back: "Voltar ao início",
};

export const blog = {
  seo: {
    title: "Blog sobre automação com IA e WhatsApp | Southlike",
    description:
      "Notas práticas da Southlike Software sobre automação com IA, atendimento no WhatsApp, qualificação de leads e recuperação de vendas.",
  },
  title: "Blog",
  intro: "Notas práticas sobre automação com IA.",
  empty: "Ainda não há artigos por aqui.",
  back: "Voltar ao blog",
  updated: "atualizado em",
};

export const privacidade = {
  seo: {
    title: "Política de Privacidade | Southlike Software",
    description:
      "Como a Southlike Software coleta, usa e protege os dados pessoais de quem navega neste site e entra em contato, conforme a LGPD.",
  },
};

export const naoEncontrada = {
  seo: { title: "Página não encontrada | Southlike Software" },
  title: "Essa página não existe.",
  text: "O endereço mudou ou nunca existiu.",
  back: "Ir para o início",
};

/** Bloco de contato das páginas sem CTA próprio (serviços, blog, privacidade…). */
export const contatoPadrao: ClosingCta = home.cta;
