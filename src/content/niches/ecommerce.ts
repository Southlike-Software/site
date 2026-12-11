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

export const ecommerce: NicheContent = {
  slug: "ecommerce",
  name: "E-commerce",
  whatsappMessage:
    "Olá! Vim pelo site da Southlike e quero saber mais sobre atendimento e recuperação de carrinho para e-commerce.",

  seo: {
    title: "Atendimento e carrinho abandonado no e-commerce | Southlike",
    description:
      "Atendimento no WhatsApp, dúvida de produto, status de pedido e recuperação de carrinho, com integração a Nuvemshop ou Shopify. Consulta gratuita de 30 minutos.",
    ogTitle: "Atendimento no WhatsApp e recuperação de carrinho para e-commerce",
    ogDescription:
      "IA que tira dúvida, informa pedido e retoma o carrinho abandonado, integrada à Nuvemshop, à Shopify e ao seu CRM.",
  },

  hero: {
    eyebrow: "Para e-commerce",
    h1: "O cliente pergunta no WhatsApp. O carrinho espera. A venda esfria.",
    subhead:
      "IA que tira dúvida de produto, informa status de pedido e retoma o carrinho abandonado — integrada à Nuvemshop ou à Shopify, no tom da sua loja, com transferência para a sua equipe quando a conversa pede pessoa.",
    ctas: nicheHeroCtas,
    trust: ["Implementação personalizada", "Suporte direto do fundador", "Garantia de 30 dias"],
  },

  problem: {
    title: "Sua loja já está no ar. O furo está no intervalo entre o interesse e o pedido pago.",
    paragraphs: [
      "O cliente compara preço com a conversa aberta. Se a resposta demora, ele fecha a aba. Se o carrinho fica cheio e ninguém retoma com jeito, a campanha paga pela visita e não pela venda. E, depois da compra, “cadê meu pedido?” toma a fila inteira do atendimento.",
    ],
    listIntro: "Situações típicas:",
    items: [
      {
        lead: "Dúvida de produto sem resposta na hora.",
        text: "Tamanho, prazo, frete, troca. A pergunta é simples; o silêncio é caro.",
      },
      {
        lead: "Carrinho abandonado que ninguém retoma — ou que é retomado com spam.",
        text: "Ou a loja não faz follow-up, ou dispara mensagem genérica demais, no momento errado.",
      },
      {
        lead: "Status de pedido na mão da equipe.",
        text: "Rastreio, atraso e troca deveriam ser consulta, não uma conversa de 20 minutos a cada disparo dos Correios.",
      },
      {
        lead: "Ferramentas que não se falam.",
        text: "A loja está na Nuvemshop ou na Shopify, a conversa no WhatsApp, o cadastro no CRM. A equipe vira a integração.",
      },
    ],
    closing:
      "Quem já vende pela internet não precisa de mais um pop-up. Precisa de um atendimento que conheça produto, pedido e carrinho.",
  },

  solution: {
    title: "O que a Southlike constrói para a sua loja",
    intro:
      "Um atendimento com IA no WhatsApp, ligado ao catálogo e aos pedidos da sua plataforma, com recuperação de carrinho no tom da marca.",
    listIntro: solutionListIntro,
    bullets: [
      "Responde dúvida frequente de produto, política de troca, prazo e frete, com as regras que vocês definirem.",
      "Consulta status de pedido e ajuda o cliente a acompanhar a entrega, sem a equipe copiar código de rastreio à mão.",
      "Identifica carrinho abandonado e retoma a conversa com contexto — o que ficou no carrinho, não um “oi, ainda está aí?” genérico.",
      "Qualifica a intenção (dúvida, reclamação, interesse em comprar, pós-venda) e passa para um atendente humano quando o caso exige: trocas delicadas, dano, cobrança, cliente recorrente VIP, por exemplo.",
      "Registra o que importa no CRM ou no painel combinado, para a equipe não recomeçar a conversa do zero.",
    ],
    closing: [
      "A loja continua com a sua voz. A IA opera com roteiro, catálogo e limites combinados com vocês — e sabe a hora de calar e chamar pessoa.",
    ],
  },

  how: {
    title: "Da loja atual a um atendimento que enxerga o pedido",
    steps: [
      {
        title: "Conversa",
        note: "consulta gratuita de 30 minutos",
        text: "Olhamos plataforma, volume de conversas, principais dúvidas, como vocês lidam hoje com carrinho abandonado e o que não pode ser automatizado.",
      },
      {
        title: "Diagnóstico",
        text: "Mapeamos o roteiro, as integrações (loja, WhatsApp, CRM) e a política de recuperação de carrinho — frequência, tom e exceções. Você recebe escopo, prazo e investimento.",
      },
      {
        title: "Implementação",
        text: "Conectamos o atendimento à plataforma, testamos com a equipe, ajustamos as respostas com o seu catálogo e só então ampliamos os fluxos de recuperação e pós-venda.",
      },
    ],
    timelineTitle,
    timeline: [
      {
        when: "Semanas 1–2",
        title: "Análise e roteiro",
        text: "categorias, dúvidas mais comuns, políticas da loja, tom de voz e regras de transferência.",
      },
      {
        when: "Semanas 3–4",
        title: "Atendimento no ar",
        text: "WhatsApp integrado à loja, consulta de pedido e testes com a equipe.",
      },
      {
        when: "Mês 2",
        title: "Recuperação e refinamento",
        text: "carrinho abandonado, follow-up pós-compra e ajustes com base nas conversas reais.",
      },
      {
        when: "Mês 3",
        title: "Consolidação",
        text: "treinamento, documentação e rotina de acompanhamento das métricas combinadas.",
      },
    ],
  },

  integrations: {
    title: "A conversa ligada à loja, não solta no WhatsApp",
    disclaimer: integrationsDisclaimer,
    items: [
      "WhatsApp Business",
      "Nuvemshop",
      "Shopify",
      "CRMs da operação, quando fizer parte do escopo (por exemplo, RD Station, Pipedrive, HubSpot ou Kommo)",
    ],
    closing:
      "Usa Tray, WooCommerce ou outra plataforma? Avaliamos no diagnóstico se a integração entra no projeto.",
  },

  offer: {
    title: "Pacotes para e-commerce, com valor de partida",
    intro:
      "O modelo é um retainer mensal, com proposta fechada depois da consulta gratuita. Sem taxa escondida e sem cobrança por conversa ou por pedido recuperado.",
    packages: [
      {
        name: "Atendimento no WhatsApp",
        price: PRICE_PLACEHOLDER,
        text: "Dúvidas de produto e política da loja, status de pedido e transferência para humano, com o roteiro e o tom da sua marca.",
      },
      {
        name: "Vendas no WhatsApp",
        price: PRICE_PLACEHOLDER,
        text: "Tudo do atendimento, mais recuperação de carrinho abandonado, follow-up pós-compra e visão do que a loja está convertendo ou perdendo no canal.",
      },
    ],
    note: "O valor exato depende do volume de pedidos, do tamanho do catálogo, do número de canais e da profundidade da integração. Tudo isso vai para a proposta.",
    included:
      "Incluso nos dois pacotes: implementação personalizada, suporte direto do fundador, treinamento da equipe e otimização contínua.",
  },

  founding: {
    title: "Condições de early adopter para as primeiras lojas",
    intro:
      "Estamos selecionando os primeiros e-commerces deste posicionamento para uma parceria Founding Partner. Como early adopter, você recebe condições diferenciadas em troca de um depoimento honesto sobre atendimento e recuperação de carrinho.",
    bullets: [
      "Preço reduzido durante toda a parceria",
      "Acesso direto ao fundador",
      "Influência no que construímos em seguida (roteiros, integrações, relatórios)",
    ],
    closing: "Se houver encaixe, falamos da vaga na consulta.",
    proofTitle,
    proof: [
      { tag: "[DEPOIMENTO]", text: "lojista ou responsável de operação, com autorização" },
      {
        tag: "[CASE]",
        text: "tipo de loja, o que foi implementado e resultado real (somente com dado verificado)",
      },
    ],
  },

  faq: [
    {
      q: "A IA vai falar como a minha marca?",
      a: "Sim, dentro do roteiro que montamos com vocês: tom, o que pode prometer, o que nunca deve afirmar (prazo, estoque, desconto) e quando transferir para uma pessoa.",
    },
    {
      q: "Funciona com Nuvemshop e Shopify?",
      a: "Sim, essas são as plataformas prioritárias desta oferta. Outras lojas são avaliadas no diagnóstico, antes do escopo fechar.",
    },
    {
      q: "A recuperação de carrinho não vai parecer invasiva?",
      a: "O fluxo é combinado com vocês: quantas mensagens, em que intervalo, com que conteúdo e quais exceções (cliente que já pediu para não ser contactado, pedido já pago, reclamação em andamento). Recuperar carrinho não é disparar sequência genérica.",
    },
    {
      q: "A IA resolve “cadê meu pedido?” sozinha?",
      a: "No pacote em que a consulta de pedido está no escopo, ela busca o status na plataforma e responde o que estiver disponível. Se houver atraso atípico, extravio ou cobrança, a conversa vai para a equipe.",
    },
    {
      q: "Preciso trocar de plataforma?",
      a: "Não é o ponto de partida. Integramos o que você já usa. Se alguma conexão não for viável, isso aparece no diagnóstico, não depois do início da implementação.",
    },
    {
      q: "Qual é a garantia?",
      a: "Se em 30 dias o sistema não estiver funcionando conforme prometido, cancelamento imediato com reembolso integral. Se atrasarmos o prazo acordado no escopo, o trabalho extra é por nossa conta.",
    },
  ],

  cta: {
    title: "Transforme o WhatsApp da loja em atendimento — e em recuperação de venda.",
    text: "Solicite uma análise gratuita ou agende 30 minutos. Vamos ver como sua operação atende hoje e onde o carrinho está esfriando.",
    ...nicheCtaLabels,
  },

  guarantees,
};
