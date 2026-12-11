import type { NicheSlug } from "./types";

/**
 * Conversas de exemplo do hero (design "Conversa").
 *
 * São ilustrações, não fazem parte da copy original: mostram o tipo de troca
 * que cada página descreve, com situações que a própria copy cita. Não usam
 * nome de pessoa ou empresa real nem número que pareça resultado. Na página
 * aparecem sempre com a legenda "Exemplo de conversa".
 */

export interface ChatMessage {
  from: "cliente" | "ia" | "sistema";
  text: string;
  time?: string;
}

export interface ChatExample {
  /** Nome exibido no topo da janela de conversa. */
  title: string;
  /** Linha de status abaixo do nome. */
  status: string;
  /** Como o leitor de tela chama quem escreve as mensagens recebidas. */
  clientLabel: string;
  messages: ChatMessage[];
}

export const chatExamples: Record<"home" | NicheSlug, ChatExample> = {
  home: {
    title: "Atendimento",
    status: "IA respondendo fora do horário",
    clientLabel: "Lead",
    messages: [
      { from: "cliente", time: "21:47", text: "Oi! Vi o anúncio de vocês. Ainda dá para falar com alguém hoje?" },
      { from: "ia", time: "21:47", text: "Oi! Dá, sim. Me conta em uma frase o que você está procurando?" },
      { from: "cliente", time: "21:49", text: "Quero entender como funciona e quanto custa para a minha empresa." },
      { from: "ia", time: "21:49", text: "Anotado. Prefere seguir por aqui ou marcar uma conversa com a equipe amanhã cedo?" },
      { from: "cliente", time: "21:50", text: "Amanhã cedo." },
      { from: "sistema", text: "Lead qualificado e repassado à equipe, com o histórico" },
    ],
  },

  clinicas: {
    title: "Recepção da clínica",
    status: "IA respondendo, recepção fechada",
    clientLabel: "Paciente",
    messages: [
      { from: "cliente", time: "22:14", text: "Boa noite! Vocês atendem no convênio X?" },
      { from: "ia", time: "22:14", text: "Boa noite! Atendemos, sim. É primeira consulta ou retorno?" },
      { from: "cliente", time: "22:15", text: "Primeira consulta." },
      { from: "ia", time: "22:15", text: "Tenho horário na quinta de manhã ou na sexta à tarde. Qual fica melhor?" },
      { from: "cliente", time: "22:16", text: "Quinta de manhã." },
      { from: "sistema", text: "Consulta agendada, lembrete programado" },
    ],
  },

  ecommerce: {
    title: "Atendimento da loja",
    status: "IA respondendo, ligada aos pedidos",
    clientLabel: "Cliente",
    messages: [
      { from: "cliente", time: "13:02", text: "Oi, cadê meu pedido?" },
      { from: "ia", time: "13:02", text: "Oi! Achei aqui: ele saiu para entrega hoje. Quer o link de rastreio?" },
      { from: "cliente", time: "13:03", text: "Quero. E o que ficou no meu carrinho ontem?" },
      { from: "ia", time: "13:03", text: "Continua salvo, com os mesmos itens. Te mando o link para finalizar?" },
      { from: "cliente", time: "13:04", text: "Manda!" },
      { from: "sistema", text: "Carrinho retomado com contexto" },
    ],
  },

  agencias: {
    title: "Comercial da agência",
    status: "SDR de IA, fora do horário comercial",
    clientLabel: "Lead",
    messages: [
      { from: "cliente", time: "23:08", text: "Oi, vim pelo anúncio. Vocês cuidam de tráfego para loja online?" },
      { from: "ia", time: "23:08", text: "Oi! Cuidamos. Para te direcionar bem: qual é o segmento e vocês já investem em mídia?" },
      { from: "cliente", time: "23:10", text: "Moda. Já investimos, mas queremos escalar ainda este mês." },
      { from: "ia", time: "23:10", text: "Entendi. Posso reservar um horário amanhã com quem cuida de propostas?" },
      { from: "cliente", time: "23:11", text: "Pode, à tarde." },
      { from: "sistema", text: "Lead quente passado ao closer, com resumo no CRM" },
    ],
  },

  "produtos-digitais": {
    title: "Suporte do lançamento",
    status: "IA respondendo, carrinho aberto",
    clientLabel: "Lead",
    messages: [
      { from: "cliente", time: "20:31", text: "Comecei a compra e parei. Serve para o meu caso? Estou começando agora." },
      { from: "ia", time: "20:31", text: "Pelo programa, serve: o conteúdo parte do básico. O que travou na hora de pagar?" },
      { from: "cliente", time: "20:32", text: "Posso parcelar?" },
      { from: "ia", time: "20:32", text: "Pode. As opções aparecem no checkout. Quer o link para retomar de onde parou?" },
      { from: "cliente", time: "20:33", text: "Quero." },
      { from: "sistema", text: "Checkout retomado" },
    ],
  },
};
