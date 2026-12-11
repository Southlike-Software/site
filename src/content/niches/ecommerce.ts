import type { NicheContent } from "../types";
import { closingText } from "../ui";

export const ecommerce: NicheContent = {
  slug: "ecommerce",
  name: "E-commerce",
  service: "Atendimento com IA no WhatsApp e recuperação de carrinho abandonado para e-commerce",
  whatsappMessage:
    "Olá! Vim pelo site da Southlike e quero saber mais sobre atendimento e recuperação de carrinho com IA.",

  seo: {
    title: "IA para atendimento e carrinho abandonado | Southlike",
    description:
      "IA no WhatsApp que tira dúvida de produto, informa o pedido e retoma o carrinho abandonado, integrada à Nuvemshop ou à Shopify. Conversa gratuita de 30 minutos.",
    ogTitle: "Atendimento e recuperação de carrinho para e-commerce",
    ogDescription:
      "Responde a dúvida, acha o pedido e retoma o carrinho, no tom da sua marca. Integrada à Nuvemshop ou à Shopify.",
  },

  hero: {
    h1: "Responde a dúvida, acha o pedido, retoma o carrinho.",
    sub: "IA no WhatsApp ligada à sua Nuvemshop ou Shopify, falando no tom da sua marca.",
  },

  pains: {
    title: "O que custa caro hoje",
    items: [
      "O cliente pergunta, ninguém responde e ele compra em outra loja.",
      "“Cadê meu pedido?” ocupa a fila inteira do atendimento.",
      "O carrinho cheio fica sem retomada, ou recebe um disparo genérico.",
    ],
  },

  does: {
    title: "O que a IA faz",
    items: [
      {
        title: "Tira dúvidas",
        text: "Produto, troca, prazo e frete, seguindo as regras da loja.",
      },
      {
        title: "Informa o pedido",
        text: "Consulta o status na plataforma. Ninguém copia código de rastreio à mão.",
      },
      {
        title: "Retoma o carrinho",
        text: "Volta ao cliente sabendo o que ficou no carrinho. Nada de “oi, sumiu?”.",
      },
      {
        title: "Passa para a equipe",
        text: "Troca delicada, produto danificado ou cobrança vão para uma pessoa.",
      },
    ],
  },

  integrations: {
    tools: ["WhatsApp Business", "Nuvemshop", "Shopify"],
    note: "CRM (RD Station, Pipedrive, HubSpot ou Kommo) entra quando faz parte do escopo. Usa Tray, WooCommerce ou outra plataforma? Avaliamos no diagnóstico.",
  },

  packages: [
    {
      name: "Atendimento no WhatsApp",
      text: "Dúvidas de produto, políticas da loja e status de pedido, com transferência para a equipe.",
    },
    {
      name: "Vendas no WhatsApp",
      text: "Tudo do primeiro, mais recuperação de carrinho, follow-up pós-compra e visão do que o canal converte.",
    },
  ],

  timeline: [
    { when: "Semanas 1–2", text: "Dúvidas frequentes, políticas da loja e tom de voz." },
    { when: "Semanas 3–4", text: "WhatsApp ligado à loja e consulta de pedido no ar." },
    { when: "Mês 2", text: "Recuperação de carrinho e follow-up pós-compra." },
    { when: "Mês 3", text: "Treinamento e acompanhamento das métricas combinadas." },
  ],

  faq: [
    {
      q: "Como funciona a recuperação de carrinho abandonado pelo WhatsApp?",
      a: "Quando um cliente deixa o carrinho na Nuvemshop ou na Shopify, a IA retoma a conversa no WhatsApp, no tom da sua marca, e tira a dúvida que travou a compra. Você define quantas mensagens, em que intervalo e quem fica de fora.",
    },
    {
      q: "A IA fala como a minha marca?",
      a: "Sim. Definimos juntos o tom, o que ela pode prometer e o que nunca afirma: prazo, estoque, desconto.",
    },
    {
      q: "A recuperação de carrinho não fica invasiva?",
      a: "Você decide quantas mensagens, em que intervalo e as exceções. Quem já pagou ou pediu para não ser contatado fica de fora.",
    },
    {
      q: "Preciso trocar de plataforma?",
      a: "Não. Integramos o que você usa. Se alguma conexão não for viável, você fica sabendo no diagnóstico.",
    },
  ],

  cta: {
    title: "Quer ver isso na sua loja?",
    text: closingText,
  },
};
