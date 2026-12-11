import type { NicheContent } from "../types";
import { closingText } from "../ui";

export const clinicas: NicheContent = {
  slug: "clinicas",
  name: "Clínicas",
  service: "Recepcionista com IA no WhatsApp para clínicas",
  whatsappMessage: "Olá! Vim pelo site da Southlike e quero saber mais sobre a recepção com IA para clínicas.",

  seo: {
    title: "Recepção com IA para clínicas no WhatsApp | Southlike",
    description:
      "IA que responde o paciente no WhatsApp, agenda a consulta e confirma presença, integrada ao Feegow ou ao iClinic. Conversa gratuita de 30 minutos.",
    ogTitle: "Recepção com IA para clínicas",
    ogDescription:
      "Responde o paciente a qualquer hora, agenda na agenda real e reduz faltas. Com cuidado de LGPD desde o primeiro fluxo.",
  },

  hero: {
    h1: "A recepção fecha. O WhatsApp da clínica, não.",
    sub: "Uma recepcionista com IA que responde o paciente, agenda a consulta e confirma presença. Integrada ao Feegow ou ao iClinic.",
  },

  pains: {
    title: "O que custa caro hoje",
    items: [
      "O paciente escreve à noite e marca em outra clínica.",
      "A recepção passa o dia confirmando, remarcando e repetindo as mesmas respostas.",
      "A falta sem aviso deixa o horário vazio.",
    ],
  },

  does: {
    title: "O que a IA faz",
    items: [
      {
        title: "Responde a qualquer hora",
        text: "Horários, convênios, preparo de exame, endereço. Só o que a clínica autorizar.",
      },
      {
        title: "Agenda de verdade",
        text: "Propõe e confirma horários na agenda real e registra o combinado.",
      },
      {
        title: "Reduz faltas",
        text: "Lembra, pede confirmação e avisa a equipe quando um horário libera.",
      },
      {
        title: "Chama uma pessoa",
        text: "Urgência, reclamação ou caso sensível vai para a recepção, com o histórico.",
      },
    ],
  },

  lgpd: {
    title: "Dado de paciente, tratado com cuidado",
    items: [
      "A clínica é a controladora dos dados. A Southlike atua como operadora.",
      "Coletamos só o que o fluxo precisa para atender, agendar e confirmar.",
      "Nenhum dado de paciente treina modelo público de IA.",
      "Acesso restrito e contrato com acordo de tratamento de dados (DPA).",
    ],
    note: "Não prometemos selo nem “certificação LGPD”. Prometemos desenho cuidadoso e contrato claro. Os dados de quem usa este site estão na [Política de Privacidade](privacidade).",
  },

  integrations: {
    tools: ["WhatsApp Business", "Feegow", "iClinic", "Google Agenda"],
    note: "Usa outro sistema? Avaliamos no diagnóstico.",
  },

  packages: [
    {
      name: "Recepcionista IA",
      text: "Atendimento no WhatsApp, triagem e agendamento, com transferência para a equipe.",
    },
    {
      name: "Clínica completa",
      text: "Tudo do primeiro, mais lembretes, confirmação de presença, integração com Feegow ou iClinic e painel de agendamentos e faltas.",
    },
  ],

  timeline: [
    { when: "Semanas 1–2", text: "Roteiro, regras de agenda e tom de voz." },
    { when: "Semanas 3–4", text: "WhatsApp e agendamento no ar, em teste com a recepção." },
    { when: "Mês 2", text: "Lembretes, confirmação de presença e integração completa." },
    { when: "Mês 3", text: "Treinamento final e rotina de acompanhamento." },
  ],

  faq: [
    {
      q: "O que é uma recepcionista com IA?",
      a: "É um atendimento no WhatsApp da clínica que responde o paciente a qualquer hora, agenda na agenda real, confirma presença e chama a recepção quando o caso pede uma pessoa. Na Southlike, integrado ao Feegow ou ao iClinic.",
    },
    {
      q: "A IA substitui a recepcionista?",
      a: "Não. Ela assume o repetitivo e o fora de hora. Acolhimento e casos sensíveis continuam com a equipe.",
    },
    {
      q: "Funciona com Feegow e iClinic?",
      a: "Sim, são as integrações prioritárias. Outros sistemas são avaliados no diagnóstico.",
    },
    {
      q: "E quando o paciente quer falar com uma pessoa?",
      a: "A conversa é transferida com o histórico. As regras de transferência são da clínica: convênio, urgência, reclamação, menor de idade.",
    },
  ],

  cta: {
    title: "Quer ver isso na sua clínica?",
    text: closingText,
  },
};
