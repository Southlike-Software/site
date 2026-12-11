import type { Cta, Guarantee } from "../types";

/** CTAs do hero, iguais nas quatro páginas de nicho. */
export const nicheHeroCtas: [Cta, Cta, Cta] = [
  { label: "Solicitar análise gratuita", target: "form" },
  { label: "Agendar consulta de 30 minutos", target: "cal" },
  { label: "Falar no WhatsApp", target: "whatsapp" },
];

/** Bloco de garantias reutilizável (texto atual do site, mantido). */
export const guarantees: Guarantee[] = [
  {
    title: "Garantia de 30 dias",
    text: "Se em 30 dias o sistema não estiver funcionando conforme prometido, cancelamento imediato com reembolso integral.",
  },
  {
    title: "Entrega no prazo",
    text: "Se ultrapassarmos o prazo acordado no escopo, o trabalho extra é por nossa conta — sem custo adicional.",
  },
];

export const nicheCtaLabels = {
  calLabel: "Agendar consulta de 30 minutos",
  whatsappLabel: "Falar no WhatsApp",
  formLead: "Formulário abaixo.",
  formPromise: "Retorno em até 2 horas úteis via WhatsApp.",
};

export const proofTitle = "Espaço reservado para prova social";
export const integrationsDisclaimer = "Estas são integrações — não logos de clientes.";
export const timelineTitle = "Cronograma típico (ajustado na proposta):";
export const solutionListIntro = "Na prática, o sistema:";
