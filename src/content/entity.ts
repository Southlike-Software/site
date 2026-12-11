/**
 * Quem é a Southlike, em frases que se sustentam sozinhas. Alimenta os dados
 * estruturados (JSON-LD) e o /llms.txt, que é o que buscadores e assistentes
 * de IA leem para descrever a empresa. Só fatos que já estão no site.
 */
export const entity = {
  /** Uma frase: o que a empresa é. */
  description:
    "A Southlike Software é uma empresa brasileira de software que constrói automação com IA para quem já vende online: atendimento no WhatsApp, qualificação de leads e recuperação de vendas paradas, integrados ao CRM e aos sistemas que a empresa já usa.",
  /** Para quem. */
  audience: "Clínicas, e-commerce, agências de marketing e produtos digitais, em todo o Brasil, com trabalho 100% remoto.",
  founder: {
    name: "Marcus Quirino",
    jobTitle: "Fundador",
    description:
      "Engenheiro de software com experiência em sistemas de missão crítica na ADP Brasil Labs, um dos maiores provedores de tecnologia de RH e folha de pagamento do mundo.",
  },
  /** Temas em que a empresa trabalha (knowsAbout). */
  topics: [
    "Automação com IA",
    "Atendimento no WhatsApp com IA",
    "Qualificação de leads",
    "SDR de IA",
    "Recuperação de carrinho abandonado",
    "Recuperação de checkout",
    "Agendamento automático para clínicas",
    "Integração com CRM",
    "LGPD",
  ],
  /** Perfis públicos da empresa. */
  sameAs: ["https://github.com/Southlike-Software"],
};
