/**
 * Funil da demonstração em vídeo: assistir → responder → marcar a conversa.
 * Copy das quatro páginas em /demonstracao. A duração, os capítulos e a
 * transcrição do vídeo vêm de src/assets/vsl/meta.json (gerado pelo render em
 * video/), para a página nunca divergir do vídeo.
 */

export const funnelSteps = [
  { key: "assistir", label: "Assista" },
  { key: "responder", label: "Responda" },
  { key: "marcar", label: "Marque a conversa" },
] as const;

export type FunnelStep = (typeof funnelSteps)[number]["key"];

/** Link para o funil na home. */
export const funnelEntry = {
  label: (duration: string) => `Ver a demonstração em vídeo (${duration})`,
};

export const vslPage = {
  seo: {
    title: "Demonstração: IA que atende, vende e recupera carrinho | Southlike",
    description:
      "Vídeo de 2 minutos: um agente de IA atende no WhatsApp, oferece o kit com o roteiro do comercial, registra tudo no CRM e recupera o carrinho abandonado. Loja e dados fictícios.",
    ogTitle: "Veja a IA atender, vender e recuperar um carrinho",
    ogDescription:
      "Do primeiro “oi” ao pagamento aprovado, com o que acontece por baixo: estoque, CRM, link de pagamento e follow-up.",
  },
  h1: "Veja a IA atender, vender e recuperar um carrinho.",
  sub: "Do primeiro “oi” ao pagamento aprovado, com o que acontece por baixo: estoque, CRM, link de pagamento e follow-up.",
  play: "Assistir",
  playLabel: (duration: string) => `Assistir à demonstração, ${duration}, com som e legendas`,
  fallback: "Abrir o vídeo",
  caption: "Com legendas. A loja, a cliente e os valores são fictícios.",
  cta: "Responder 4 perguntas",
  ctaNote: "Leva um minuto. Depois você escolhe o horário da conversa.",
  chaptersTitle: "O que aparece no vídeo",
  chapterAction: "Ir para",
  showsTitle: "O que o exemplo mostra",
  shows: [
    {
      title: "Resposta com dado real",
      text: "Antes de responder, o agente consulta o estoque. Nada de “vou verificar e te retorno”.",
    },
    {
      title: "O roteiro do seu comercial",
      text: "A oferta do kit segue a regra que a equipe já usa: uma vez, com motivo, sem insistir.",
    },
    {
      title: "Tudo registrado sozinho",
      text: "Negócio no CRM com o resumo, link de pagamento e follow-up agendado, sem ninguém copiar nada.",
    },
    {
      title: "Carrinho que volta",
      text: "Checkout parado vira conversa: o agente pergunta o que travou e resolve a dúvida.",
    },
  ],
  honestyTitle: "Sobre o exemplo",
  honesty:
    "A loja, a cliente, os preços e os roteiros de venda do vídeo foram criados para a demonstração. No seu projeto, o agente usa os seus roteiros e os sistemas que você já tem. Ainda não publicamos casos de clientes: só vamos mostrar resultado real, com autorização.",
  transcriptTitle: "Ler a transcrição",
  closingTitle: "Faz sentido para a sua operação?",
  closingText: "Responda 4 perguntas e escolha um horário. A conversa é de 30 minutos, sem custo.",
};

export const diagnosticoPage = {
  seo: { title: "Conte sobre a sua operação | Southlike Software" },
  h1: "Conte um pouco da sua operação.",
  sub: "Seu contato e 4 perguntas rápidas. Assim a conversa de 30 minutos já começa no ponto certo.",
  asideTitle: "Depois de enviar",
  aside: [
    "Você escolhe o horário da conversa na próxima tela.",
    "Se preferir não marcar agora, a gente entra em contato em até 2 horas úteis.",
  ],
  back: "Voltar ao vídeo",
};

export const agendarPage = {
  seo: { title: "Escolha o horário da conversa | Southlike Software" },
  h1: "Recebemos suas respostas. Agora, o horário.",
  hello: (name: string) => `Obrigado, ${name}. Agora, o horário.`,
  sub: "30 minutos por vídeo, sem custo. Você mostra a operação e a gente diz, com franqueza, se há encaixe.",
  panelTitle: "Conversa de 30 minutos",
  panelText: "Por vídeo. Escolha o dia e a hora; o convite chega no seu e-mail.",
  open: "Ver horários disponíveis",
  loading: "Carregando a agenda…",
  failed: "A agenda não carregou aqui. Abra em outra aba:",
  external: "Abrir a agenda em outra aba",
  later: "Prefere não marcar agora? Tudo bem: entramos em contato em até 2 horas úteis.",
  agendaTitle: "Na conversa",
  agenda: [
    "Como o cliente chega hoje e onde a venda trava.",
    "Quais ferramentas e roteiros a equipe já usa.",
    "Se há encaixe, o próximo passo: diagnóstico com escopo, prazo e valor fechados.",
  ],
};

export const confirmadoPage = {
  seo: { title: "Conversa marcada | Southlike Software" },
  h1: "Conversa marcada.",
  sub: "O convite com o link da chamada vai para o seu e-mail. Para remarcar, use o link desse mesmo e-mail.",
  prepTitle: "Se quiser adiantar",
  prep: [
    "Liste as ferramentas que a equipe usa: loja, CRM, ERP, agenda, pagamento.",
    "Separe um roteiro de venda ou de atendimento que já funciona.",
    "Pense em um caso recente de venda que se perdeu no caminho.",
  ],
  back: "Voltar ao início",
};
