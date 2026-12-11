import type { NicheSlug } from "./types";

/**
 * Campos do formulário de lead, por página.
 * `name` é o nome enviado para POST /api/lead — ver src/pages/api/lead.ts.
 */

export type FormId = "home" | NicheSlug;

export interface FormField {
  name:
    | "name"
    | "company"
    | "phone"
    | "segment"
    | "tool"
    | "leadVolume"
    | "pain"
    | "projectFor"
    | "salesModel"
    | "message";
  label: string;
  type: "text" | "tel" | "select" | "textarea";
  required: boolean;
  options?: string[];
  placeholder?: string;
  autocomplete?: string;
  /** Opção do select que abre um campo de texto "especificar" (enviado como toolOther). */
  otherOption?: string;
  /** Ocupa a linha inteira em layouts de duas colunas. */
  wide?: boolean;
}

export interface FormSpec {
  id: FormId;
  /** Valor fixo de `segment` nas páginas de nicho (na home o visitante escolhe). */
  segment?: string;
  fields: FormField[];
  submitLabel: string;
}

const VOLUME_PADRAO = ["0–30", "31–100", "101–300", "300+"];
const SUBMIT = "Pedir análise gratuita";

const nome: FormField = {
  name: "name",
  label: "Nome",
  type: "text",
  required: true,
  placeholder: "Seu nome",
  autocomplete: "name",
};

const whatsapp: FormField = {
  name: "phone",
  label: "WhatsApp com DDD",
  type: "tel",
  required: true,
  placeholder: "(11) 99999-9999",
  autocomplete: "tel-national",
};

const empresa = (label: string, placeholder: string): FormField => ({
  name: "company",
  label,
  type: "text",
  required: true,
  placeholder,
  autocomplete: "organization",
});

export const forms: Record<FormId, FormSpec> = {
  home: {
    id: "home",
    submitLabel: SUBMIT,
    fields: [
      nome,
      empresa("Empresa", "Nome da empresa"),
      whatsapp,
      {
        name: "segment",
        label: "Tipo de negócio",
        type: "select",
        required: true,
        options: ["Clínica", "E-commerce", "Agência", "Produto digital", "Outro"],
      },
      {
        name: "leadVolume",
        label: "Conversas ou leads por mês",
        type: "select",
        required: true,
        options: VOLUME_PADRAO,
      },
      {
        name: "message",
        label: "O que mais atrapalha hoje?",
        type: "textarea",
        required: false,
        placeholder: "Em uma ou duas frases",
        wide: true,
      },
    ],
  },

  clinicas: {
    id: "clinicas",
    segment: "Clínica",
    submitLabel: SUBMIT,
    fields: [
      nome,
      empresa("Clínica", "Nome da clínica"),
      whatsapp,
      {
        name: "tool",
        label: "Sistema de gestão",
        type: "select",
        required: true,
        options: ["Feegow", "iClinic", "Google Agenda", "Outro (especificar)"],
        otherOption: "Outro (especificar)",
      },
      {
        name: "leadVolume",
        label: "Conversas no WhatsApp por mês",
        type: "select",
        required: true,
        options: VOLUME_PADRAO,
      },
      {
        name: "pain",
        label: "Maior dor hoje",
        type: "select",
        required: true,
        options: [
          "Resposta lenta",
          "Fora do expediente",
          "Faltas (no-show)",
          "Agenda desorganizada",
          "Outro",
        ],
      },
    ],
  },

  ecommerce: {
    id: "ecommerce",
    segment: "E-commerce",
    submitLabel: SUBMIT,
    fields: [
      nome,
      empresa("Loja", "Nome da loja"),
      whatsapp,
      {
        name: "tool",
        label: "Plataforma",
        type: "select",
        required: true,
        options: ["Nuvemshop", "Shopify", "Outra (especificar)"],
        otherOption: "Outra (especificar)",
      },
      {
        name: "leadVolume",
        label: "Pedidos por mês",
        type: "select",
        required: true,
        options: ["até 100", "101–500", "501–2.000", "2.000+"],
      },
      {
        name: "pain",
        label: "Maior dor hoje",
        type: "select",
        required: true,
        options: [
          "Dúvida de produto",
          "Status de pedido",
          "Carrinho abandonado",
          "Fila de atendimento",
          "Outro",
        ],
      },
    ],
  },

  agencias: {
    id: "agencias",
    segment: "Agência",
    submitLabel: SUBMIT,
    fields: [
      nome,
      empresa("Agência", "Nome da agência"),
      whatsapp,
      {
        name: "tool",
        label: "CRM",
        type: "select",
        required: true,
        options: ["RD Station", "Pipedrive", "HubSpot", "Kommo", "Outro (especificar)"],
        otherOption: "Outro (especificar)",
      },
      {
        name: "leadVolume",
        label: "Leads por mês",
        type: "select",
        required: true,
        options: VOLUME_PADRAO,
      },
      {
        name: "projectFor",
        label: "O projeto é para",
        type: "select",
        required: true,
        options: ["Comercial da agência", "Cliente da agência", "Ainda não sei"],
      },
      {
        name: "pain",
        label: "Maior dor hoje",
        type: "select",
        required: true,
        options: [
          "Resposta lenta",
          "Qualificação inconsistente",
          "Handoff fraco",
          "CRM desatualizado",
          "Outro",
        ],
        wide: true,
      },
    ],
  },

  "produtos-digitais": {
    id: "produtos-digitais",
    segment: "Produto digital",
    submitLabel: SUBMIT,
    fields: [
      nome,
      empresa("Produto ou empresa", "Nome do produto ou da empresa"),
      whatsapp,
      {
        name: "tool",
        label: "Plataforma de pagamento",
        type: "select",
        required: true,
        options: ["Hotmart", "Kiwify", "Outra (especificar)"],
        otherOption: "Outra (especificar)",
      },
      {
        name: "salesModel",
        label: "Modelo de venda",
        type: "select",
        required: true,
        options: ["Lançamento", "Perpétuo", "Os dois"],
      },
      {
        name: "leadVolume",
        label: "Leads no último ciclo ou mês",
        type: "select",
        required: true,
        options: ["0–100", "101–500", "501–2.000", "2.000+"],
      },
      {
        name: "pain",
        label: "Maior dor hoje",
        type: "select",
        required: true,
        options: [
          "Atendimento no pico",
          "Qualificação",
          "Checkout abandonado",
          "Dúvidas repetidas",
          "Outro",
        ],
        wide: true,
      },
    ],
  },
};

/** Texto legal exibido junto ao botão. rich: usar rich() de src/lib/rich.ts. */
export const formLegal =
  "Ao enviar, você aceita a [Política de Privacidade](privacidade).";

/** Link alternativo abaixo do botão. rich. */
export const formAltLink = "Prefere marcar direto? [Escolha um horário](cal).";

export const formMessages = {
  required: "Preencha este campo.",
  selectRequired: "Escolha uma opção.",
  phone: "Informe o WhatsApp com DDD. Exemplo: (11) 99999-9999.",
  sending: "Enviando…",
  failed:
    "O envio falhou. Tente de novo em instantes ou chame no WhatsApp.",
};
