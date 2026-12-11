import type { NicheSlug } from "../content/types";

/**
 * Textos próprios deste design (Concierge). O conteúdo das páginas vem de
 * src/content; aqui fica só o que o conceito acrescenta: o recado que a IA
 * deixa para a equipe e os rótulos da interface.
 *
 * Os recados são exemplos ilustrativos, sempre marcados como "Exemplo".
 * Não citam cliente, resultado nem número real.
 */

export interface Recado {
  para: string;
  chegou: string;
  pedido: string;
  resolvido: string;
  ficaComVoce: string;
}

export const recadoRotulos = {
  titulo: "Recado",
  exemplo: "Exemplo",
  para: "Para",
  chegou: "Chegou",
  pedido: "Pedido",
  resolvido: "Resolvido",
  ficaComVoce: "Fica com você",
  legenda: "O tipo de recado que a IA deixa para a sua equipe.",
};

export const recados: Record<"home" | NicheSlug, Recado> = {
  home: {
    para: "Sua equipe",
    chegou: "23h14, pelo WhatsApp",
    pedido: "Preço e horário para esta semana",
    resolvido: "Dúvidas respondidas, horário reservado, cadastro atualizado",
    ficaComVoce: "Aprovar a condição de pagamento que o cliente pediu",
  },
  clinicas: {
    para: "Recepção",
    chegou: "21h40, pelo WhatsApp",
    pedido: "Remarcar a consulta de quinta",
    resolvido: "Novo horário reservado na agenda, lembrete programado",
    ficaComVoce: "Paciente quer conversar sobre o resultado de um exame",
  },
  ecommerce: {
    para: "Atendimento",
    chegou: "Domingo, 22h05",
    pedido: "Saber do pedido e trocar um item",
    resolvido: "Status e rastreio informados",
    ficaComVoce: "A troca: o produto chegou com defeito",
  },
  agencias: {
    para: "Closer",
    chegou: "Sábado, 19h30, pela campanha",
    pedido: "Proposta de gestão de tráfego",
    resolvido: "Lead qualificado, reunião marcada, CRM preenchido",
    ficaComVoce: "A reunião de segunda. O resumo está no CRM",
  },
  "produtos-digitais": {
    para: "Suporte",
    chegou: "23h52, no último dia de carrinho aberto",
    pedido: "Dúvida sobre a garantia antes de pagar",
    resolvido: "Respondido com o roteiro aprovado, link do checkout reenviado",
    ficaComVoce: "Pediu um parcelamento fora da regra",
  },
};

export const interfaceRotulos = {
  pular: "Pular para o conteúdo",
  menu: "Menu",
  inicio: "Southlike Software, página inicial",
  navPrincipal: "Principal",
  navRodape: "Rodapé",
  rodapeNavegacao: "Navegação",
  rodapeContato: "Contato",
  erro404: "Erro 404",
  blogVerServicos: "Ver serviços",
};
