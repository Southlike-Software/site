import type { NicheContent } from "../types";
import { closingText } from "../ui";

export const agencias: NicheContent = {
  slug: "agencias",
  name: "Agências",
  service: "SDR de IA no WhatsApp para agências de marketing",
  whatsappMessage: "Olá! Vim pelo site da Southlike e quero saber mais sobre o SDR de IA para agências.",

  seo: {
    title: "SDR de IA para agências de marketing | Southlike",
    description:
      "SDR de IA no WhatsApp que responde o lead na hora, qualifica com o seu critério e entrega ao closer com tudo registrado no CRM. Conversa gratuita de 30 minutos.",
    ogTitle: "SDR de IA para agências",
    ogDescription:
      "Resposta imediata, qualificação com o seu critério e passagem limpa para o closer. Integrado a RD Station, Pipedrive, HubSpot ou Kommo.",
  },

  hero: {
    h1: "Lead respondido na hora. Closer só com quem vale a reunião.",
    sub: "Um SDR de IA no WhatsApp que qualifica com o seu critério e registra tudo no CRM.",
  },

  pains: {
    title: "O que custa caro hoje",
    items: [
      "O lead da campanha esfria esperando o primeiro contato.",
      "Cada pessoa do time qualifica de um jeito.",
      "O closer entra na reunião sem contexto e o CRM vive desatualizado.",
    ],
  },

  does: {
    title: "O que a IA faz",
    items: [
      {
        title: "Responde na hora",
        text: "Inclusive à noite e no fim de semana, no tom da agência.",
      },
      {
        title: "Qualifica com o seu critério",
        text: "Segmento, porte, orçamento, prazo, dor. As perguntas que o seu comercial já faz.",
      },
      {
        title: "Entrega ao closer",
        text: "Agenda ou encaminha, com resumo da conversa e CRM preenchido.",
      },
      {
        title: "Faz o follow-up",
        text: "Insiste o combinado e para quando o lead pede ou o closer assume.",
      },
    ],
  },

  integrations: {
    tools: ["WhatsApp Business", "RD Station", "Pipedrive", "HubSpot", "Kommo"],
    note: "Outro CRM, formulário, Meta ou Google? Avaliamos no diagnóstico.",
  },

  packages: [
    {
      name: "SDR de IA",
      text: "Resposta imediata, qualificação e passagem ao closer com resumo da conversa.",
    },
    {
      name: "Operação comercial",
      text: "Tudo do primeiro, mais registro completo no CRM, follow-up e visão do funil: volume, tempo de resposta e reuniões marcadas.",
    },
  ],

  timeline: [
    { when: "Semanas 1–2", text: "Cliente ideal, perguntas de qualificação e mapa do CRM." },
    { when: "Semanas 3–4", text: "Primeira versão do SDR, em teste com o time." },
    { when: "Mês 2", text: "Follow-up e ajustes com base em conversas reais." },
    { when: "Mês 3", text: "Treinamento dos closers e rotina de funil." },
  ],

  faq: [
    {
      q: "O que é um SDR de IA?",
      a: "É um pré-vendedor no WhatsApp que responde o lead assim que ele chega, faz as perguntas de qualificação com o critério da agência, registra tudo no CRM e entrega ao closer só quem vale a reunião, com resumo da conversa.",
    },
    {
      q: "O lead sabe que fala com uma IA?",
      a: "Não fingimos ser gente. O objetivo é ser rápido, claro e útil. Quem pede uma pessoa, fala com uma pessoa.",
    },
    {
      q: "É para a agência ou para os clientes dela?",
      a: "Os dois são possíveis, com o escopo definido na conversa. Não vendemos white-label pronto para revenda.",
    },
    {
      q: "E se o volume de campanha oscilar?",
      a: "O sistema é pensado para o pico. Mudança grande de volume se ajusta na mensalidade, sem cobrança por lead.",
    },
  ],

  cta: {
    title: "Quer ver isso no seu comercial?",
    text: closingText,
  },
};
