import type { NicheSlug } from "../content/types";

/**
 * Cenários da janela "Exemplo" do hero. Tudo aqui é ilustrativo: nomes e
 * mensagens inventados, sem cliente real, sem métrica e sem resultado.
 */

export interface DemoMessage {
  from: "cliente" | "ia";
  text: string;
}

export interface DemoEvent {
  /** Índice da mensagem depois da qual o registro aparece. */
  after: number;
  time: string;
  /** O que o sistema fez, em uma ou duas palavras. */
  system: string;
  text: string;
  /** Ferramenta onde o registro foi feito (nome de integração). */
  tool?: string;
}

export interface DemoScenario {
  slug: NicheSlug;
  /** Rótulo da aba. */
  tab: string;
  /** Primeiro nome de quem escreve. */
  contact: string;
  /** Quando a conversa começa. */
  when: string;
  messages: DemoMessage[];
  events: DemoEvent[];
}

export const demoLabels = {
  tag: "Exemplo",
  tabs: "Exemplos por tipo de operação",
  chat: "Conversa no WhatsApp",
  log: "O que o sistema fez",
  ia: "IA",
};

export const scenarios: DemoScenario[] = [
  {
    slug: "clinicas",
    tab: "Clínicas",
    contact: "Marina",
    when: "Terça, 21:47",
    messages: [
      { from: "cliente", text: "Oi! Tem horário com dermatologista essa semana?" },
      { from: "ia", text: "Oi, Marina! Tenho quinta às 14h30 ou sexta às 9h com a Dra. Helena. Qual prefere?" },
      { from: "cliente", text: "Quinta às 14h30." },
      { from: "ia", text: "Marcado. Na quarta eu te mando um lembrete para confirmar." },
    ],
    events: [
      { after: 0, time: "21:47", system: "Triagem", text: "Paciente nova, quer agendar consulta." },
      { after: 2, time: "21:48", system: "Agenda", text: "Quinta, 14h30, Dra. Helena.", tool: "Feegow" },
      { after: 3, time: "21:48", system: "Lembrete", text: "Pedido de confirmação programado para quarta." },
    ],
  },
  {
    slug: "ecommerce",
    tab: "E-commerce",
    contact: "Rafael",
    when: "Domingo, 22:15",
    messages: [
      { from: "ia", text: "Oi, Rafael! O tênis que ficou no seu carrinho ainda tem no 42. Ficou alguma dúvida?" },
      { from: "cliente", text: "Dá para trocar se não servir?" },
      { from: "ia", text: "Dá. A primeira troca é por conta da loja. Quer o link para finalizar?" },
      { from: "cliente", text: "Quero, pode mandar." },
    ],
    events: [
      { after: 0, time: "22:15", system: "Carrinho", text: "Parado desde a tarde: tênis, tamanho 42.", tool: "Nuvemshop" },
      { after: 2, time: "22:16", system: "Resposta", text: "Política de troca, conforme a regra da loja." },
      { after: 3, time: "22:17", system: "Pedido", text: "Link de pagamento enviado, carrinho retomado.", tool: "Nuvemshop" },
    ],
  },
  {
    slug: "agencias",
    tab: "Agências",
    contact: "Bruno",
    when: "Sábado, 19:02",
    messages: [
      { from: "ia", text: "Oi, Bruno! Recebi seu pedido de proposta. Qual é o segmento e quando querem começar?" },
      { from: "cliente", text: "Loja de móveis. Queremos anunciar já no mês que vem." },
      { from: "ia", text: "Ótimo. A Carla, que cuida de varejo, tem terça às 10h. Marco para você?" },
      { from: "cliente", text: "Pode marcar." },
    ],
    events: [
      { after: 0, time: "19:02", system: "Lead", text: "Formulário da campanha, respondido na hora." },
      { after: 1, time: "19:04", system: "Qualificação", text: "Varejo, começa em um mês. Pronto para reunião." },
      { after: 3, time: "19:05", system: "CRM", text: "Negócio criado, com resumo e reunião na terça.", tool: "Pipedrive" },
    ],
  },
  {
    slug: "produtos-digitais",
    tab: "Produtos digitais",
    contact: "Juliana",
    when: "Último dia, 23:52",
    messages: [
      { from: "cliente", text: "O curso serve para quem está começando do zero?" },
      { from: "ia", text: "Serve. O primeiro módulo parte do básico. Vi que você parou no Pix: quer o link de novo?" },
      { from: "cliente", text: "Quero! Achei que tinha perdido o prazo." },
      { from: "ia", text: "Aqui está. Ele abre no ponto em que você parou." },
    ],
    events: [
      { after: 0, time: "23:52", system: "Dúvida", text: "Respondida com o roteiro aprovado." },
      { after: 1, time: "23:52", system: "Qualificação", text: "Pronta para comprar, checkout parado.", tool: "Hotmart" },
      { after: 3, time: "23:53", system: "Checkout", text: "Retomado, novo Pix gerado.", tool: "Hotmart" },
    ],
  },
];

export const scenarioBySlug = Object.fromEntries(scenarios.map((s) => [s.slug, s])) as Record<
  NicheSlug,
  DemoScenario
>;

/** Rótulos pequenos que só este design usa. */
export const chrome = {
  skip: "Pular para o conteúdo",
  menu: "Menu",
  themeDark: "Usar tema escuro",
  themeLight: "Usar tema claro",
  footerSolutions: "Soluções",
  footerCompany: "Empresa",
  footerContact: "Contato",
};
