import { PRICE_PLACEHOLDER } from "../../config/site";
import type { NicheContent } from "../types";
import {
  guarantees,
  integrationsDisclaimer,
  nicheCtaLabels,
  nicheHeroCtas,
  proofTitle,
  solutionListIntro,
} from "./shared";

export const produtosDigitais: NicheContent = {
  slug: "produtos-digitais",
  name: "Produtos digitais",
  whatsappMessage:
    "Olá! Vim pelo site da Southlike e quero saber mais sobre qualificação de leads e recuperação de checkout para produtos digitais.",

  seo: {
    title: "IA para infoprodutos, SaaS e creators | Southlike Software",
    description:
      "Qualificação de leads e recuperação de checkout com IA para lançamentos e perpétuo, integrada a Hotmart ou Kiwify. Consulta gratuita de 30 minutos.",
    ogTitle: "Qualificação de leads e recuperação de checkout para produtos digitais",
    ogDescription:
      "IA que atende no WhatsApp, qualifica interesse e recupera quem não terminou a compra — no lançamento ou no perpétuo, no Hotmart, na Kiwify e no seu funil.",
  },

  hero: {
    eyebrow: "Para produtos digitais",
    h1: "O lead entrou no disparo. A compra parou no checkout.",
    subhead:
      "IA que atende no WhatsApp, qualifica o interesse e recupera quem começou a comprar e não terminou — para infoprodutos, SaaS e creators, no lançamento ou no perpétuo, integrada ao Hotmart, à Kiwify e ao seu funil.",
    ctas: nicheHeroCtas,
    trust: ["Implementação personalizada", "Suporte direto do fundador", "Garantia de 30 dias"],
  },

  problem: {
    title: "O funil já existe. O que vaza é a conversa — e a compra pela metade.",
    paragraphs: [
      "No lançamento, o volume estoura e o time não responde todo mundo com o mesmo critério. No perpétuo, o lead chega num dia fraco e esfria. Em ambos, uma parte entra no checkout, trava no pagamento, na dúvida ou no medo — e ninguém retoma com contexto.",
    ],
    listIntro: "Situações recorrentes:",
    items: [
      {
        lead: "Pico de lançamento, atendimento desigual.",
        text: "Quem pergunta primeiro leva atenção; quem chega no meio da copia e cola leva resposta genérica, ou nenhuma.",
      },
      {
        lead: "Lead curioso misturado com lead pronto.",
        text: "O comercial (ou o próprio founder) gasta energia com quem só quer um cupom, e deixa esperar quem já está pronto para comprar ou assinar.",
      },
      {
        lead: "Checkout abandonado sem recuperação com jeito.",
        text: "O e-mail automático da plataforma ajuda, mas a dúvida real (“serve para o meu caso?”, “como funciona a garantia?”, “posso parcelar?”) vive no WhatsApp.",
      },
      {
        lead: "Ferramentas soltas.",
        text: "Captura numa página, pagamento no Hotmart ou na Kiwify, conversa no WhatsApp, controle numa planilha. Na hora do número, ninguém fecha a história do lead.",
      },
    ],
    closing:
      "Quem já vende produto digital não precisa de mais uma página de captura. Precisa de um sistema que atenda, triagem e recupere a compra com o mesmo cuidado do copy do lançamento.",
  },

  solution: {
    title: "O que a Southlike constrói para o seu produto digital",
    intro:
      "Um atendimento com IA no WhatsApp, ligado ao seu funil e à plataforma de pagamento, para qualificar interesse e recuperar checkout — no lançamento e no perpétuo.",
    listIntro: solutionListIntro,
    bullets: [
      "Responde dúvidas frequentes sobre o produto, formato, público, garantia e próximos passos, com um roteiro aprovado por você. O que a IA não souber, ela não inventa: transfere.",
      "Qualifica o lead: estágio (só conhecendo, comparando, pronto para comprar), perfil e objeção principal.",
      "Encaminha para o closer, para o suporte ou para uma sequência de nutrição, conforme a regra do seu funil.",
      "Identifica quem chegou ao checkout e não concluiu, e retoma a conversa com contexto — sem repetir o mesmo disparo genérico da plataforma.",
      "Acompanha o volume no pico do lançamento, para a fila não virar silêncio na hora em que o tráfego e a lista estão aquecidos.",
      "Integra Hotmart ou Kiwify (e o restante do funil combinado) para o status de compra e o atendimento se enxergarem.",
    ],
    closing: [
      "Você continua dono da oferta, da cópia e do relacionamento. A IA opera dentro do que foi aprovado e sabe a hora de chamar você ou o seu time.",
    ],
  },

  how: {
    title: "Do funil atual a um atendimento que aguenta o lançamento",
    steps: [
      {
        title: "Conversa",
        note: "consulta gratuita de 30 minutos",
        text: "Entendemos o produto (infoproduto, SaaS, comunidade, mentoria), se a dor maior é lançamento ou perpétuo, qual plataforma de pagamento está no ar e como o atendimento funciona hoje.",
      },
      {
        title: "Diagnóstico",
        text: "Mapeamos dúvidas frequentes, objeções, regras de qualificação, política de recuperação de checkout e integrações. Você recebe escopo, prazo e investimento — inclusive o plano para o pico, se houver data de carrinho aberto.",
      },
      {
        title: "Implementação",
        text: "Montamos o roteiro, conectamos WhatsApp e plataforma, testamos com o time e entramos em operação com folga para ajustar antes do pico, sempre que o calendário permitir.",
      },
    ],
    timelineTitle: "Cronograma típico (ajustado na proposta e nas datas de lançamento):",
    timeline: [
      {
        when: "Semanas 1–2",
        title: "Análise e roteiro",
        text: "oferta, FAQs, objeções, tom de voz, regras de transferência e mapa do funil.",
      },
      {
        when: "Semanas 3–4",
        title: "Qualificação no ar",
        text: "atendimento no WhatsApp, triagem e testes com conversas reais de baixo volume.",
      },
      {
        when: "Mês 2",
        title: "Recuperação e pico",
        text: "recuperação de checkout, ajustes de roteiro e preparação para janela de lançamento, se houver.",
      },
      {
        when: "Mês 3",
        title: "Consolidação",
        text: "operação perpétua, treinamento, documentação e acompanhamento dos indicadores combinados.",
      },
    ],
    note: "Se a data do carrinho estiver próxima, falamos com franqueza o que cabe nesse prazo e o que fica para o ciclo seguinte. Não prometemos milagre de véspera.",
  },

  integrations: {
    title: "A conversa enxerga a compra, não só a captura",
    disclaimer: integrationsDisclaimer,
    items: [
      "WhatsApp Business",
      "Hotmart",
      "Kiwify",
      "CRMs ou ferramentas de funil já usadas na operação, quando fizerem parte do escopo (por exemplo, RD Station, ActiveCampaign ou planilha/CRM combinado no diagnóstico)",
    ],
    closing:
      "Outras plataformas de pagamento ou de área de membros são avaliadas antes do escopo fechar.",
  },

  offer: {
    title: "Pacotes para produtos digitais, com valor de partida",
    intro:
      "O modelo é um retainer mensal, com proposta depois da consulta gratuita. Sem taxa escondida e sem cobrança por checkout recuperado ou por lead.",
    packages: [
      {
        name: "Qualificação de leads",
        price: PRICE_PLACEHOLDER,
        text: "Atendimento no WhatsApp, triagem de interesse e encaminhamento para o closer, o suporte ou a nutrição — no lançamento ou no perpétuo.",
      },
      {
        name: "Conversão e recuperação",
        price: PRICE_PLACEHOLDER,
        text: "Tudo da qualificação, mais recuperação de quem não concluiu o checkout e reengajamento de quem demonstrou interesse e não comprou, com visão do funil combinada com você.",
      },
    ],
    note: "O valor exato depende do volume da lista, da janela de lançamento, do número de ofertas e da profundidade da integração com Hotmart, Kiwify ou o restante do funil. Isso entra na proposta.",
    included:
      "Incluso nos dois pacotes: implementação personalizada, suporte direto do fundador, treinamento do time e otimização contínua.",
  },

  founding: {
    title: "Condições de early adopter para os primeiros produtos digitais",
    intro:
      "Estamos selecionando os primeiros infoprodutos, SaaS e creators deste posicionamento para uma parceria Founding Partner. Como early adopter, você recebe condições diferenciadas em troca de um depoimento honesto sobre atendimento, qualificação e recuperação de checkout.",
    bullets: [
      "Preço reduzido durante toda a parceria",
      "Acesso direto ao fundador",
      "Influência no que priorizamos em seguida (roteiros de lançamento, integrações, relatórios)",
    ],
    closing:
      "Se houver encaixe — e folga de calendário até o próximo carrinho —, falamos da vaga na consulta.",
    proofTitle,
    proof: [
      {
        tag: "[DEPOIMENTO]",
        text: "criador, founder ou responsável de lançamento, com autorização",
      },
      {
        tag: "[CASE]",
        text: "tipo de oferta, o que foi implementado e resultado real (somente com dado verificado)",
      },
    ],
  },

  faq: [
    {
      q: "A IA pode errar sobre o meu produto?",
      a: "Ela só afirma o que estiver no roteiro aprovado por você. Dúvida fora da base, caso-limite ou promessa comercial vai para uma pessoa. Preferimos uma transferência a uma resposta inventada.",
    },
    {
      q: "Funciona com Hotmart e Kiwify?",
      a: "Sim, são as plataformas prioritárias desta oferta. Outras plataformas de pagamento entram na avaliação do diagnóstico.",
    },
    {
      q: "Dá tempo de implementar antes do meu próximo lançamento?",
      a: "Depende da data. Na consulta olhamos o calendário com franqueza: o que entra nesta janela e o que fica para o perpétuo ou para o ciclo seguinte. Não começamos um projeto de véspera só para “estar no ar”.",
    },
    {
      q: "A recuperação de checkout substitui o e-mail da plataforma?",
      a: "Não necessariamente. Ela complementa: trata a dúvida e a objeção no WhatsApp, com contexto, enquanto a plataforma segue com os avisos dela. O cruzamento é combinado para não assediar quem já comprou ou quem pediu para não ser contactado.",
    },
    {
      q: "Serve para SaaS, comunidade e mentoria, ou só para infoproduto clássico?",
      a: "Serve para quem já vende um produto ou oferta digital com funil e checkout. O roteiro muda (trial, plano, onboarding, garantia), o princípio é o mesmo: qualificar e recuperar com critério.",
    },
    {
      q: "Qual é a garantia?",
      a: "Se em 30 dias o sistema não estiver funcionando conforme prometido, cancelamento imediato com reembolso integral. Se atrasarmos o prazo acordado no escopo, o trabalho extra é por nossa conta.",
    },
  ],

  cta: {
    title: "Faça o atendimento aguentar o lançamento — e recuperar quem parou no checkout.",
    text: "Solicite uma análise gratuita ou agende 30 minutos. Vamos ver como o seu funil atende hoje e o que dá para sistematizar antes do próximo pico.",
    ...nicheCtaLabels,
  },

  guarantees,
};
