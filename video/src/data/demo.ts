/**
 * A conversa da demonstração e o que o sistema faz por baixo.
 * TUDO FICTÍCIO: loja, cliente, produtos, preços e estoque. O vídeo mostra o
 * aviso "Loja e dados fictícios" durante toda a demonstração.
 *
 * Cada item tem um `cue`: a palavra da narração em que ele aparece.
 */
import type { SalesScript } from "./sales-scripts";

export type Tool = "WhatsApp" | "Roteiros" | "ERP" | "CRM" | "Pagamento" | "Agenda" | "Loja virtual" | "Equipe";

export interface Cue {
  seg: string;
  word: string;
  nth?: number;
  offset?: number;
}

export interface ChatItem {
  kind: "msg" | "link";
  from: "cliente" | "agente";
  text: string;
  time: string;
  cue: Cue;
}

export interface LogItem {
  system: string;
  text: string;
  tool: Tool;
  time: string;
  cue: Cue;
}

export const store = {
  name: "Loja Exemplo",
  notice: "Loja e dados fictícios",
  customer: "Carla",
  product: "Tênis Vento",
  kit: "Kit iniciante",
  price: "R$ 359,90",
};

export const tools: Tool[] = ["WhatsApp", "Roteiros", "ERP", "CRM", "Pagamento", "Agenda", "Loja virtual", "Equipe"];

export const chat: ChatItem[] = [
  { kind: "msg", from: "cliente", time: "22:40", text: "Oi! O tênis Vento tem no 38? Tô começando a correr.", cue: { seg: "inbound", word: "Carla", offset: -0.2 } },
  {
    kind: "msg",
    from: "agente",
    time: "22:40",
    text: "Oi, Carla! Tem sim, o Vento 38 está em estoque. O amortecimento é macio, bom para quem está começando. Comprando hoje, sai amanhã cedo.",
    cue: { seg: "inbound", word: "resposta" },
  },
  {
    kind: "msg",
    from: "agente",
    time: "22:41",
    text: "Uma dica: quem está começando costuma ter bolha nas primeiras semanas. No kit com a meia de compressão, os dois saem por R$ 359,90, R$ 39,90 a menos. Quer o kit?",
    cue: { seg: "upsell", word: "oferece" },
  },
  { kind: "msg", from: "cliente", time: "22:42", text: "Pode ser o kit!", cue: { seg: "hood", word: "Ela", offset: -0.3 } },
  { kind: "link", from: "agente", time: "22:42", text: "Pix ou até 3x no cartão.", cue: { seg: "hood", word: "link" } },
  { kind: "msg", from: "agente", time: "23:25", text: "Carla, seu kit ficou reservado até amanhã às 10h. Ficou alguma dúvida para fechar?", cue: { seg: "recovery", word: "lembra" } },
  { kind: "msg", from: "cliente", time: "23:27", text: "Fiquei na dúvida do frete.", cue: { seg: "recovery", word: "Ela", nth: 1 } },
  {
    kind: "msg",
    from: "agente",
    time: "23:27",
    text: "Para o seu CEP o frete é grátis acima de R$ 299, e o kit já passa disso. Mando o link de novo?",
    cue: { seg: "recovery", word: "explica" },
  },
  { kind: "link", from: "agente", time: "23:28", text: "Reservado até amanhã, 10h.", cue: { seg: "recovery", word: "link", offset: 0.4 } },
];

export const log: LogItem[] = [
  { system: "Triagem", text: "Intenção de compra: Tênis Vento, número 38.", tool: "WhatsApp", time: "22:40", cue: { seg: "inbound", word: "pergunta" } },
  { system: "Estoque", text: "Vento 38: 4 unidades disponíveis.", tool: "ERP", time: "22:40", cue: { seg: "inbound", word: "consulta" } },
  { system: "Roteiro", text: "Kit iniciante: oferecer uma vez, com o motivo.", tool: "Roteiros", time: "22:41", cue: { seg: "upsell", word: "roteiro", nth: 0 } },
  { system: "Negócio", text: "Criado: Carla, Kit iniciante, R$ 359,90. Resumo da conversa anexado.", tool: "CRM", time: "22:42", cue: { seg: "hood", word: "CRM" } },
  { system: "Cobrança", text: "Link gerado: Pix ou cartão em até 3x.", tool: "Pagamento", time: "22:42", cue: { seg: "hood", word: "pagamento" } },
  { system: "Follow-up", text: "Agendado para 23:25, se o pagamento não entrar.", tool: "Agenda", time: "22:42", cue: { seg: "hood", word: "acompanhamento" } },
  { system: "Carrinho", text: "Checkout aberto e parado na etapa de frete.", tool: "Loja virtual", time: "22:45", cue: { seg: "recovery", word: "frete", nth: 0 } },
  { system: "Roteiro", text: "Recuperação, 1º contato: lembrar e perguntar, sem desconto.", tool: "Roteiros", time: "23:25", cue: { seg: "recovery", word: "roteiro" } },
  { system: "Frete", text: "Regra da loja: grátis acima de R$ 299 para este CEP.", tool: "Loja virtual", time: "23:27", cue: { seg: "recovery", word: "confere" } },
  { system: "Pagamento", text: "Aprovado no Pix: R$ 359,90.", tool: "Pagamento", time: "23:29", cue: { seg: "won", word: "Pagamento" } },
  { system: "Pedido", text: "Pedido criado e estoque baixado.", tool: "ERP", time: "23:29", cue: { seg: "won", word: "pedido" } },
  { system: "Negócio", text: "Marcado como ganho.", tool: "CRM", time: "23:29", cue: { seg: "won", word: "ganho" } },
  { system: "Pós-venda", text: "Mensagem programada para 7 dias após a entrega.", tool: "Agenda", time: "23:29", cue: { seg: "won", word: "pós-venda" } },
  { system: "Transbordo", text: "Fora do roteiro, a conversa vai para a equipe com o histórico.", tool: "Equipe", time: "", cue: { seg: "won", word: "equipe" } },
];

/** Cartões de roteiro que aparecem em destaque. */
export const scriptMoments: { id: SalesScript["id"]; from: Cue; to: Cue }[] = [
  { id: "upsell-kit", from: { seg: "upsell", word: "roteiro", nth: 0 }, to: { seg: "upsell", word: "oferece" } },
  { id: "recuperacao-1", from: { seg: "recovery", word: "roteiro" }, to: { seg: "recovery", word: "lembra", offset: 0.6 } },
];

/** O checkout que a cliente abre e abandona. */
export const checkout = {
  open: { seg: "recovery", word: "Abre" } as Cue,
  stall: { seg: "recovery", word: "frete", nth: 0 } as Cue,
  close: { seg: "recovery", word: "Quarenta", offset: -0.1 } as Cue,
  steps: ["Carrinho", "Identificação", "Frete", "Pagamento"],
  stallAt: 2,
};

/** Pulo no tempo: 22:43 → 23:25. */
export const timeSkip = { at: { seg: "recovery", word: "Quarenta" } as Cue, from: "22:43", to: "23:25", label: "40 minutos depois" };

export const approved = { at: { seg: "won", word: "Pagamento" } as Cue, until: { seg: "won", word: "pedido", offset: 0.4 } as Cue };
