import type { NicheSlug } from "../content/types";

/**
 * Nós do diagrama de fluxo (assinatura visual da opção "Sistema").
 * Só rótulos, todos tirados da copy de cada página — sem número nem métrica.
 */
export interface Pipeline {
  /** Descrição lida por leitores de tela. */
  label: string;
  nodes: string[];
}

export const pipelines: Record<"home" | NicheSlug, Pipeline> = {
  // home.problem.closing: "captação, atendimento, qualificação, handoff e acompanhamento"
  home: {
    label: "O fluxo completo que a Southlike monta",
    nodes: ["captação", "atendimento", "qualificação", "handoff", "acompanhamento"],
  },
  // clinicas.solution + pacotes: WhatsApp, triagem, agenda, lembrete e confirmação, equipe
  clinicas: {
    label: "O fluxo da recepcionista com IA na clínica",
    nodes: ["WhatsApp", "triagem", "agenda", "lembrete e confirmação", "equipe"],
  },
  // ecommerce.solution: dúvida de produto, status de pedido, carrinho abandonado, atendente humano, CRM
  ecommerce: {
    label: "O fluxo de atendimento e recuperação de carrinho na loja",
    nodes: ["dúvida de produto", "status de pedido", "carrinho abandonado", "atendente humano", "CRM"],
  },
  // agencias.hero + solution: anúncio, resposta na hora, qualificação, closer, CRM
  agencias: {
    label: "O fluxo do SDR de IA na agência",
    nodes: ["anúncio", "resposta na hora", "qualificação", "closer", "CRM"],
  },
  // produtos-digitais.solution: lead, qualificação, closer/suporte/nutrição, checkout, recuperação
  "produtos-digitais": {
    label: "O fluxo de qualificação e recuperação de checkout",
    nodes: ["lead", "qualificação", "closer, suporte ou nutrição", "checkout", "recuperação"],
  },
};
