import type { NicheContent } from "../types";
import { closingText } from "../ui";

export const produtosDigitais: NicheContent = {
  slug: "produtos-digitais",
  name: "Produtos digitais",
  service: "Qualificação de leads e recuperação de checkout com IA para produtos digitais",
  whatsappMessage:
    "Olá! Vim pelo site da Southlike e quero saber mais sobre qualificação e recuperação de checkout com IA.",

  seo: {
    title: "IA para lançamentos e checkout abandonado | Southlike",
    description:
      "IA no WhatsApp que atende no pico do lançamento, qualifica o lead e recupera o checkout parado, integrada à Hotmart ou à Kiwify. Conversa gratuita de 30 minutos.",
    ogTitle: "Qualificação e recuperação de checkout para produtos digitais",
    ogDescription:
      "Atende no pico, separa quem está pronto para comprar e retoma o checkout parado. No lançamento e no perpétuo.",
  },

  hero: {
    h1: "Segura o pico do lançamento. Recupera o checkout parado.",
    sub: "Atendimento com IA no WhatsApp, ligado à Hotmart ou à Kiwify. No lançamento e no perpétuo.",
  },

  pains: {
    title: "O que custa caro hoje",
    items: [
      "No pico, a fila de dúvidas vira silêncio.",
      "Quem estava pronto para comprar espera junto com o curioso.",
      "O checkout abandonado recebe só o e-mail padrão da plataforma.",
    ],
  },

  does: {
    title: "O que a IA faz",
    items: [
      {
        title: "Tira dúvidas",
        text: "Produto, formato, garantia e próximos passos. Só com o roteiro que você aprovou.",
      },
      {
        title: "Qualifica",
        text: "Separa quem está conhecendo, comparando ou pronto para comprar.",
      },
      {
        title: "Encaminha",
        text: "Closer, suporte ou nutrição, conforme a regra do seu funil.",
      },
      {
        title: "Recupera o checkout",
        text: "Retoma, com contexto, quem começou a compra e parou.",
      },
    ],
  },

  integrations: {
    tools: ["WhatsApp Business", "Hotmart", "Kiwify"],
    note: "RD Station, ActiveCampaign ou o CRM do seu funil entram quando fazem parte do escopo. Outras plataformas são avaliadas antes de fechar.",
  },

  packages: [
    {
      name: "Qualificação de leads",
      text: "Atendimento, triagem e encaminhamento para closer, suporte ou nutrição.",
    },
    {
      name: "Conversão e recuperação",
      text: "Tudo do primeiro, mais recuperação de checkout e reengajamento de quem se interessou e não comprou.",
    },
  ],

  timeline: [
    { when: "Semanas 1–2", text: "Oferta, objeções, tom de voz e mapa do funil." },
    { when: "Semanas 3–4", text: "Qualificação no ar, com volume baixo." },
    { when: "Mês 2", text: "Recuperação de checkout e preparo para o lançamento." },
    { when: "Mês 3", text: "Operação no perpétuo, treinamento e indicadores." },
  ],

  faq: [
    {
      q: "Como a IA recupera o checkout abandonado?",
      a: "Quando alguém começa a compra na Hotmart ou na Kiwify e não conclui, a IA retoma a conversa no WhatsApp, responde a dúvida que travou a compra e, se precisar, passa para uma pessoa. Ela só afirma o que está no roteiro aprovado.",
    },
    {
      q: "A IA pode inventar algo sobre o meu produto?",
      a: "Ela só afirma o que está no roteiro aprovado. Fora disso, transfere para uma pessoa.",
    },
    {
      q: "Dá tempo antes do meu próximo lançamento?",
      a: "Depende da data. Na conversa dizemos com franqueza o que cabe nessa janela e o que fica para depois.",
    },
    {
      q: "Serve para SaaS, comunidade e mentoria?",
      a: "Sim. Serve para qualquer oferta digital com funil e checkout. O roteiro muda, o princípio é o mesmo.",
    },
  ],

  cta: {
    title: "Quer ver isso no seu funil?",
    text: closingText,
  },
};
