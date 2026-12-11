import { PRICE_PLACEHOLDER } from "../../config/site";
import type { NicheContent } from "../types";
import {
  guarantees,
  integrationsDisclaimer,
  nicheCtaLabels,
  nicheHeroCtas,
  proofTitle,
  solutionListIntro,
  timelineTitle,
} from "./shared";

export const agencias: NicheContent = {
  slug: "agencias",
  name: "Agências",
  whatsappMessage:
    "Olá! Vim pelo site da Southlike e quero saber mais sobre o SDR de IA para agências.",

  seo: {
    title: "SDR com IA para agências de tráfego e marketing | Southlike",
    description:
      "IA que responde o lead na hora, qualifica com o critério da agência e faz o handoff para o closer, com registro no CRM. Consulta gratuita de 30 minutos.",
    ogTitle: "SDR de IA para agências de tráfego e marketing",
    ogDescription:
      "Qualificação automática no WhatsApp, handoff para o closer e registro no CRM — para o lead do anúncio não esfriar na fila.",
  },

  hero: {
    eyebrow: "Para agências de tráfego e marketing",
    h1: "O anúncio gerou o lead. A resposta atrasou. O orçamento foi para outra agência.",
    subhead:
      "Um SDR de IA que responde na hora, qualifica com o seu critério e passa o lead quente para o closer — com tudo registrado no CRM, no tom da sua agência.",
    ctas: nicheHeroCtas,
    trust: ["Implementação personalizada", "Suporte direto do fundador", "Garantia de 30 dias"],
  },

  problem: {
    title: "O tráfego já está pago. O buraco está entre o formulário e o closer.",
    paragraphs: [
      "A agência sabe gerar lead. O que quebra a operação é a fila: mensagem que chega à noite, qualificação feita “no feeling”, closer que recebe um nome sem contexto, CRM desatualizado. O anúncio cumpriu a parte dele. A conversa, não.",
    ],
    listIntro: "Situações que atrasam o comercial:",
    items: [
      {
        lead: "Lead quente, resposta fria.",
        text: "Quem veio de campanha espera minutos, não horas. No dia seguinte, já pediu proposta em outro lugar.",
      },
      {
        lead: "SDR sobrecarregado ou inexistente.",
        text: "O closer qualifica, agenda e ainda tenta vender. Ou um estagiário copia lead de planilha em planilha.",
      },
      {
        lead: "Handoff sem contexto.",
        text: "A reunião começa com “me conta de novo o que você precisa?”, e o lead sente que falou com uma empresa desorganizada.",
      },
      {
        lead: "CRM como obrigação, não como sistema.",
        text: "Parte da conversa vive no WhatsApp pessoal de alguém. Relatório de funil vira adivinhação.",
      },
    ],
    closing:
      "A Southlike não entra para “fazer mídia”. Entra para o comercial da agência — ou o comercial dos clientes da agência, quando isso fizer parte do acordo — responder e qualificar no mesmo ritmo em que o tráfego gera demanda.",
  },

  solution: {
    title: "O que a Southlike constrói para a sua agência",
    intro:
      "Um SDR de IA no WhatsApp (e nos formulários que alimentam esse canal), treinado com o seu critério de qualificação, com handoff limpo para o closer e registro no CRM.",
    listIntro: solutionListIntro,
    bullets: [
      "Responde o lead na hora, inclusive fora do horário comercial, com a apresentação e o tom combinados com a agência.",
      "Faz as perguntas que o seu time já faria: segmento, porte, orçamento, prazo, autoridade, dor, o que já tentaram.",
      "Classifica o lead (pronto para reunião, nutrir, fora de ICP, só curioso) segundo regras suas, não segundo um script genérico de mercado.",
      "Agenda ou encaminha para o closer certo, com um resumo da conversa e os campos preenchidos no CRM.",
      "Continua o follow-up combinado quando o lead não responde, e para quando a pessoa pede — ou quando o closer assume.",
      "Devolve visibilidade: volume de leads, tempo de primeira resposta, taxa de qualificação e de reunião marcada.",
    ],
    closing: [
      "O closer continua fechando. A IA tira da frente o que é triagem e velocidade.",
      "Se a agência atende vários clientes no WhatsApp, alinhamos no diagnóstico o recorte do projeto: operação comercial da própria agência, operação de um cliente específico, ou um desenho que possa se repetir. Não prometemos um produto white-label pronto; prometemos um sistema com o tom e as regras combinados.",
    ],
  },

  how: {
    title: "Do critério do seu comercial a um SDR em operação",
    steps: [
      {
        title: "Conversa",
        note: "consulta gratuita de 30 minutos",
        text: "Entendemos se o foco é o comercial da agência, o de um cliente ou ambos; quais canais geram lead; qual CRM está no ar; e como vocês definem um lead qualificado hoje.",
      },
      {
        title: "Diagnóstico",
        text: "Documentamos ICP, perguntas de qualificação, regras de handoff, agenda dos closers e integrações. Você recebe um plano com escopo, prazo e investimento.",
      },
      {
        title: "Implementação",
        text: "Montamos o roteiro, conectamos WhatsApp e CRM, testamos com o time comercial e só então liberamos o volume real de campanha.",
      },
    ],
    timelineTitle,
    timeline: [
      {
        when: "Semanas 1–2",
        title: "Análise e critério",
        text: "ICP, perguntas, o que é lead quente, o que vai para nutrição, tom de voz e mapa do CRM.",
      },
      {
        when: "Semanas 3–4",
        title: "SDR na primeira versão",
        text: "resposta automática, qualificação, handoff e testes com o time.",
      },
      {
        when: "Mês 2",
        title: "Expansão",
        text: "follow-up, ajustes de roteiro com base em conversas reais e, se estiver no escopo, um segundo fluxo ou conta.",
      },
      {
        when: "Mês 3",
        title: "Consolidação",
        text: "treinamento dos closers, documentação e rotina de acompanhamento do funil.",
      },
    ],
  },

  integrations: {
    title: "O lead entra no CRM certo, não só numa conversa",
    disclaimer: integrationsDisclaimer,
    items: ["WhatsApp Business", "RD Station", "Pipedrive", "HubSpot", "Kommo"],
    closing:
      "Outros CRMs ou pontes com formulário, Meta ou Google entram na avaliação do diagnóstico. Se a conexão não for viável, isso é dito antes da proposta fechar.",
  },

  offer: {
    title: "Pacotes para agências, com valor de partida",
    intro:
      "O modelo é um retainer mensal, com proposta depois da consulta gratuita. Sem taxa escondida e sem cobrança por lead qualificado.",
    packages: [
      {
        name: "SDR de IA",
        price: PRICE_PLACEHOLDER,
        text: "Resposta imediata no WhatsApp, qualificação com o seu critério e handoff para o closer, com resumo da conversa.",
      },
      {
        name: "Operação comercial",
        price: PRICE_PLACEHOLDER,
        text: "Tudo do SDR de IA, mais registro completo no CRM, follow-up combinado e visão do funil (volume, tempo de resposta, reuniões marcadas).",
      },
    ],
    note: "O valor exato depende do número de funis, de closers, do volume de leads e da profundidade da integração com o CRM. Isso fica na proposta.",
    included:
      "Incluso nos dois pacotes: implementação personalizada, suporte direto do fundador, treinamento do time e otimização contínua.",
  },

  founding: {
    title: "Condições de early adopter para as primeiras agências",
    intro:
      "Estamos selecionando as primeiras agências deste posicionamento para uma parceria Founding Partner. Como early adopter, você recebe condições diferenciadas em troca de um depoimento honesto sobre o SDR no dia a dia do comercial.",
    bullets: [
      "Preço reduzido durante toda a parceria",
      "Acesso direto ao fundador",
      "Influência no que priorizamos em seguida (regras de qualificação, CRM, relatórios, múltiplos funis)",
    ],
    closing: "Se houver encaixe, falamos da vaga na consulta.",
    proofTitle,
    proof: [
      { tag: "[DEPOIMENTO]", text: "sócio ou head comercial, com autorização" },
      {
        tag: "[CASE]",
        text: "tipo de agência, o que foi implementado e resultado real (somente com dado verificado)",
      },
    ],
  },

  faq: [
    {
      q: "O lead vai perceber que está falando com uma IA?",
      a: "Somos transparentes no roteiro que vocês escolherem. O tom é da agência, as perguntas são as do seu comercial, e a transferência para o closer acontece quando o critério é atingido — ou quando a pessoa pede para falar com alguém. O objetivo não é fingir ser humano; é ser rápido, claro e útil.",
    },
    {
      q: "Isso serve para o comercial da agência ou para o cliente da agência?",
      a: "Os dois desenhos são possíveis, mas o escopo precisa ser explícito. Na consulta alinhamos se o projeto é o funil da própria agência, o de um cliente ou um formato que possa se repetir. Não vendemos um produto white-label genérico pronto para revenda.",
    },
    {
      q: "Como funciona o handoff para o closer?",
      a: "Quando o lead atinge o critério combinado, a IA agenda ou avisa o closer, entrega o resumo da conversa e atualiza o CRM. O closer não começa do zero.",
    },
    {
      q: "Funciona com o CRM que já usamos?",
      a: "Trabalhamos com RD Station, Pipedrive, HubSpot e Kommo como integrações prioritárias. Outros CRMs são avaliados no diagnóstico.",
    },
    {
      q: "E se o volume de campanha oscilar?",
      a: "O sistema é pensado para o pico que o tráfego já gera — inclusive à noite e no fim de semana. Mudanças relevantes de volume ou de funil são ajustadas no retainer, com conversa franca, sem surpresa de cobrança por lead.",
    },
    {
      q: "Qual é a garantia?",
      a: "Se em 30 dias o sistema não estiver funcionando conforme prometido, cancelamento imediato com reembolso integral. Se atrasarmos o prazo acordado no escopo, o trabalho extra é por nossa conta.",
    },
  ],

  cta: {
    title: "Faça o comercial acompanhar o ritmo do tráfego.",
    text: "Solicite uma análise gratuita ou agende 30 minutos. Vamos ver como o lead é tratado hoje, do anúncio até o closer.",
    ...nicheCtaLabels,
  },

  guarantees,
};
