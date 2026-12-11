/**
 * Roteiro da narração do VSL, em ordem. Cada trecho vira um arquivo de áudio
 * (scripts/narration.ts) e uma cena ou parte de cena no vídeo.
 *
 * `text` é o que aparece na legenda. `say`, quando existe, é o que vai para a
 * voz; `piper` é a versão com grafia fonética para a voz local de rascunho.
 * `pauseAfter` é o silêncio, em segundos, depois do trecho.
 *
 * Nada aqui fala de cliente, resultado ou número da Southlike. A loja, a
 * cliente e os valores da demonstração são fictícios e o vídeo diz isso.
 */

export interface NarrationSegment {
  id: string;
  text: string;
  /** Fala para vozes que leem bem siglas e números (ElevenLabs). */
  say?: string;
  /** Fala para a voz local de rascunho (Piper), com grafia fonética. */
  piper?: string;
  pauseAfter: number;
}

export const narration: NarrationSegment[] = [
  {
    id: "hook",
    text: "São 22h40. Alguém acabou de perguntar se o seu produto tem no tamanho dela. Ela quer comprar agora. E a sua equipe só vai ver a mensagem amanhã.",
    say: "São dez e quarenta da noite. Alguém acabou de perguntar se o seu produto tem no tamanho dela. Ela quer comprar agora. E a sua equipe só vai ver a mensagem amanhã.",
    piper: "São dez e quarenta da noite. Alguém acabou de perguntar se o seu produto tem no tamanho dela. Ela quer comprar agora. E a sua equipe só vai ver a mensagem amanhã.",
    pauseAfter: 0.7,
  },
  {
    id: "problem",
    text: "Você pagou para esse cliente chegar: anúncio, conteúdo, indicação. Mas a venda se perde no caminho. A mensagem fica sem resposta. O carrinho fica parado. E quem atende passa o dia copiando conversa para o sistema, em vez de vender.",
    pauseAfter: 0.7,
  },
  {
    id: "intro",
    text: "A Southlike constrói um agente de IA que atende no WhatsApp, segue os roteiros de venda que a sua equipe já usa e trabalha ligado aos sistemas da empresa. Veja um exemplo, do começo ao fim. A loja e os dados são fictícios.",
    say: "A Southlike constrói um agente de inteligência artificial que atende no WhatsApp, segue os roteiros de venda que a sua equipe já usa e trabalha ligado aos sistemas da empresa. Veja um exemplo, do começo ao fim. A loja e os dados são fictícios.",
    piper: "A Sáuthlaik constrói um agente de inteligência artificial que atende no WhatsApp, segue os roteiros de venda que a sua equipe já usa e trabalha ligado aos sistemas da empresa. Veja um exemplo, do começo ao fim. A loja e os dados são fictícios.",
    pauseAfter: 0.6,
  },
  {
    id: "inbound",
    text: "A Carla pergunta pelo tênis no 38. Antes de responder, o agente consulta o estoque no ERP. Tem. E a resposta chega em segundos, com o que ela precisa para decidir.",
    say: "A Carla pergunta pelo tênis no trinta e oito. Antes de responder, o agente consulta o estoque no ERP. Tem. E a resposta chega em segundos, com o que ela precisa para decidir.",
    piper: "A Carla pergunta pelo tênis no trinta e oito. Antes de responder, o agente consulta o estoque no É Erre Pê. Tem. E a resposta chega em segundos, com o que ela precisa para decidir.",
    pauseAfter: 0.4,
  },
  {
    id: "upsell",
    text: "Agora entra o roteiro do seu comercial. Quem leva esse tênis costuma levar a meia de corrida, e o roteiro manda oferecer o kit. O agente oferece como o seu melhor vendedor faria: uma vez, com um motivo, sem empurrar.",
    pauseAfter: 0.4,
  },
  {
    id: "hood",
    text: "Ela aceita. Por baixo, sem ninguém da equipe tocar em nada, o negócio é criado no CRM com o resumo da conversa, o link de pagamento é gerado e um acompanhamento fica agendado, caso ela não termine a compra.",
    piper: "Ela aceita. Por baixo, sem ninguém da equipe tocar em nada, o negócio é criado no Cê Erre Ême com o resumo da conversa, o link de pagamento é gerado e um acompanhamento fica agendado, caso ela não termine a compra.",
    pauseAfter: 0.5,
  },
  {
    id: "recovery",
    text: "E ela não termina. Abre o checkout e para no frete. Quarenta minutos depois, o agente volta à conversa com o roteiro de recuperação: lembra o que ficou no carrinho e pergunta o que travou. Ela diz que ficou na dúvida do frete. O agente confere a regra da loja, explica e manda o link de novo.",
    piper: "E ela não termina. Abre o tchécaute e para no frete. Quarenta minutos depois, o agente volta à conversa com o roteiro de recuperação: lembra o que ficou no carrinho e pergunta o que travou. Ela diz que ficou na dúvida do frete. O agente confere a regra da loja, explica e manda o link de novo.",
    pauseAfter: 0.4,
  },
  {
    id: "won",
    text: "Pagamento aprovado. O pedido entra no ERP, o negócio vira ganho no CRM e o pós-venda já fica programado. E se a conversa sair do roteiro, o agente passa para a sua equipe, com o histórico completo.",
    piper: "Pagamento aprovado. O pedido entra no É Erre Pê, o negócio vira ganho no Cê Erre Ême e o pós-venda já fica programado. E se a conversa sair do roteiro, o agente passa para a sua equipe, com o histórico completo.",
    pauseAfter: 0.8,
  },
  {
    id: "process",
    text: "Cada operação tem as suas ferramentas e os seus roteiros. Por isso a gente não vende robô pronto. Primeiro, uma conversa de 30 minutos, sem custo. Depois, um diagnóstico com escopo, prazo e valor fechados. Aí construímos, integramos e colocamos no ar com a sua equipe.",
    say: "Cada operação tem as suas ferramentas e os seus roteiros. Por isso a gente não vende robô pronto. Primeiro, uma conversa de trinta minutos, sem custo. Depois, um diagnóstico com escopo, prazo e valor fechados. Aí construímos, integramos e colocamos no ar com a sua equipe.",
    piper: "Cada operação tem as suas ferramentas e os seus roteiros. Por isso a gente não vende robô pronto. Primeiro, uma conversa de trinta minutos, sem custo. Depois, um diagnóstico com escopo, prazo e valor fechados. Aí construímos, integramos e colocamos no ar com a sua equipe.",
    pauseAfter: 0.6,
  },
  {
    id: "cta",
    text: "Mensalidade fixa, sem cobrança por conversa ou por venda, e garantia de 30 dias. Se fizer sentido para você, responda algumas perguntas rápidas aqui embaixo e escolha um horário para conversar com a gente.",
    say: "Mensalidade fixa, sem cobrança por conversa ou por venda, e garantia de trinta dias. Se fizer sentido para você, responda algumas perguntas rápidas aqui embaixo e escolha um horário para conversar com a gente.",
    piper: "Mensalidade fixa, sem cobrança por conversa ou por venda, e garantia de trinta dias. Se fizer sentido para você, responda algumas perguntas rápidas aqui embaixo e escolha um horário para conversar com a gente.",
    pauseAfter: 1.6,
  },
];
