import type { Item } from "./types";

/**
 * Textos que se repetem entre páginas: rótulos de botão, nomes de seção,
 * processo, garantias e condições. Um lugar só, para a mesma ação ter sempre
 * o mesmo nome.
 */

export const cta = {
  /** Botão do cabeçalho. */
  nav: "Agendar conversa",
  cal: "Agendar 30 minutos",
  whatsapp: "Chamar no WhatsApp",
  form: "Pedir análise gratuita",
  /** Aviso ao lado do formulário. */
  formPromise: "Resposta em até 2 horas úteis, pelo WhatsApp.",
};

/** Três fatos curtos para perto do CTA principal. */
export const assurances = ["Conversa gratuita de 30 minutos", "Garantia de 30 dias", "Direto com o fundador"];

export const sections = {
  how: "Como funciona",
  integrations: "Integrações",
  packages: "Pacotes",
  timeline: "Cronograma típico",
  timelineNote: "Ajustado na proposta.",
  terms: "Condições",
  faq: "Perguntas frequentes",
  contact: "Contato",
};

/** Processo, igual em todas as páginas. É uma sequência de verdade: 1, 2, 3. */
export const steps: Item[] = [
  {
    title: "Conversa",
    text: "30 minutos, sem custo. Você mostra a operação e a gente diz se há encaixe.",
  },
  {
    title: "Diagnóstico",
    text: "Mapeamos o fluxo e entregamos um plano com escopo, prazo e valor fechados.",
  },
  {
    title: "Implementação",
    text: "Construímos, integramos e colocamos no ar com a sua equipe. Depois, suporte e ajuste contínuo.",
  },
];

/** Como cobramos e o que garantimos. */
export const terms: Item[] = [
  {
    title: "Mensalidade fixa",
    text: "Valor fechado na proposta. Sem cobrança por lead, conversa ou venda recuperada.",
  },
  {
    title: "Garantia de 30 dias",
    text: "Não funcionou como combinado? Cancelamento na hora e reembolso integral.",
  },
  {
    title: "Prazo é compromisso",
    text: "Se atrasarmos o escopo, o trabalho extra é por nossa conta.",
  },
  {
    title: "Founding Partner",
    text: "Os primeiros clientes pagam menos durante toda a parceria, em troca de um depoimento honesto.",
  },
];

/** Frase abaixo dos dois pacotes de cada nicho. */
export const packagesNote =
  "Mensalidade fixa, definida na proposta. Os dois pacotes incluem implementação sob medida, treinamento da equipe e suporte direto do fundador.";

/** Texto padrão do bloco final de contato. */
export const closingText =
  "30 minutos, sem custo. Ou deixe seus dados: respondemos em até 2 horas úteis, pelo WhatsApp.";
