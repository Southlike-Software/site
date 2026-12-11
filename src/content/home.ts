import type { HomeContent } from "./types";
import { closingText, steps, terms } from "./ui";

export const home: HomeContent = {
  seo: {
    title: "Automação com IA no WhatsApp para quem vende online | Southlike",
    description:
      "IA que atende no WhatsApp, qualifica leads e recupera vendas paradas. Para clínicas, e-commerce, agências e produtos digitais. Conversa gratuita de 30 minutos.",
    ogTitle: "Quem responde primeiro, vende",
    ogDescription:
      "Automação com IA para clínicas, e-commerce, agências e produtos digitais: atendimento, qualificação e recuperação de vendas, ligados aos sistemas que você já usa.",
  },

  hero: {
    h1: "Quem responde primeiro, vende.",
    sub: "A Southlike constrói a automação com IA que atende no WhatsApp, qualifica o lead e recupera a venda parada. Para clínicas, e-commerce, agências e produtos digitais.",
  },

  problem: {
    title: "Onde a venda se perde",
    items: [
      "A mensagem chega fora do horário e fica para amanhã.",
      "A equipe passa o dia copiando conversa para o sistema.",
      "O chatbot solto responde, mas não agenda, não registra e não acompanha.",
    ],
  },

  niches: {
    title: "Um sistema para cada tipo de operação",
    cards: [
      {
        slug: "clinicas",
        href: "/clinicas",
        name: "Clínicas",
        title: "Recepção com IA",
        text: "Responde o paciente, agenda a consulta e confirma presença.",
      },
      {
        slug: "ecommerce",
        href: "/ecommerce",
        name: "E-commerce",
        title: "Atendimento e carrinho",
        text: "Tira dúvida, informa o pedido e retoma o carrinho abandonado.",
      },
      {
        slug: "agencias",
        href: "/agencias",
        name: "Agências",
        title: "SDR de IA",
        text: "Responde o lead na hora, qualifica e entrega ao closer.",
      },
      {
        slug: "produtos-digitais",
        href: "/produtos-digitais",
        name: "Produtos digitais",
        title: "Qualificação e checkout",
        text: "Atende no pico do lançamento e recupera o checkout parado.",
      },
    ],
  },

  how: {
    title: "Do primeiro contato ao sistema no ar",
    steps,
  },

  why: {
    title: "Por que a Southlike",
    items: [
      {
        title: "Código próprio",
        text: "Nada de no-code frágil. O sistema cresce com o seu volume.",
      },
      {
        title: "Sistema completo",
        text: "Atendimento, qualificação, CRM e painel funcionando juntos.",
      },
      {
        title: "Direto com o fundador",
        text: "Você fala com quem desenha e implementa.",
      },
      {
        title: "Engenharia de missão crítica",
        text: "Marcus Quirino, o fundador, trabalhou em sistemas de missão crítica na ADP Brasil Labs.",
      },
    ],
  },

  integrations: {
    title: "Conecta ao que você já usa",
    tools: [
      "WhatsApp Business",
      "Feegow",
      "iClinic",
      "Google Agenda",
      "Nuvemshop",
      "Shopify",
      "RD Station",
      "Pipedrive",
      "HubSpot",
      "Kommo",
      "Hotmart",
      "Kiwify",
    ],
    note: "São integrações, não clientes. Sua ferramenta não está na lista? Avaliamos no diagnóstico.",
  },

  terms: {
    title: "Como cobramos e o que garantimos",
    items: terms,
  },

  faq: [
    {
      q: "O que a Southlike Software faz?",
      a: "Constrói automação com IA para quem já vende online: atendimento no WhatsApp, qualificação de leads e recuperação de vendas paradas, ligados ao CRM e aos sistemas que a empresa já usa. Para clínicas, e-commerce, agências e produtos digitais, em todo o Brasil.",
    },
    {
      q: "Preciso trocar de sistema?",
      a: "Em geral, não. Integramos o que você já usa. Se algo não encaixar, você fica sabendo no diagnóstico, antes da proposta.",
    },
    {
      q: "Quanto custa?",
      a: "Depende do escopo. É uma mensalidade fixa, definida na proposta depois da conversa gratuita.",
    },
    {
      q: "É só um chatbot de WhatsApp?",
      a: "Não. O WhatsApp é o canal. A entrega é o sistema inteiro: atendimento, qualificação, integração e acompanhamento.",
    },
    {
      q: "Quanto tempo leva para colocar no ar?",
      a: "No cronograma típico, o atendimento no WhatsApp entra em teste entre a terceira e a quarta semana, e o sistema completo fica pronto em cerca de três meses. O prazo exato vem na proposta.",
    },
    {
      q: "Vocês atendem em qual região?",
      a: "Todo o Brasil. O trabalho é remoto do começo ao fim.",
    },
    {
      q: "Já têm casos publicados?",
      a: "Ainda não. Estamos com os primeiros clientes deste formato e só publicamos resultado real, com autorização.",
    },
  ],

  cta: {
    title: "Vamos olhar a sua operação?",
    text: closingText,
  },
};
