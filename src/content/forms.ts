import type { NicheSlug } from "./types";

/**
 * Campos do formulário de lead, por página (sugeridos na copy).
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
const SUBMIT = "Solicitar análise gratuita";

const nome: FormField = {
  name: "name",
  label: "Nome completo",
  type: "text",
  required: true,
  placeholder: "Seu nome",
  autocomplete: "name",
};

const whatsapp: FormField = {
  name: "phone",
  label: "WhatsApp (com DDD)",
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
        label: "Qual é o seu tipo de negócio?",
        type: "select",
        required: true,
        options: ["Clínica", "E-commerce", "Agência", "Produto digital", "Outro"],
      },
      {
        name: "leadVolume",
        label: "Volume mensal aproximado de conversas ou leads",
        type: "select",
        required: true,
        options: VOLUME_PADRAO,
      },
      {
        name: "message",
        label: "O que mais dói hoje?",
        type: "textarea",
        required: false,
        placeholder: "Opcional — em uma ou duas frases",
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
      empresa("Clínica / empresa", "Nome da clínica"),
      whatsapp,
      {
        name: "tool",
        label: "Sistema de gestão atual",
        type: "select",
        required: true,
        options: ["Feegow", "iClinic", "Google Agenda", "Outro (especificar)"],
        otherOption: "Outro (especificar)",
      },
      {
        name: "leadVolume",
        label: "Volume mensal aproximado de conversas no WhatsApp",
        type: "select",
        required: true,
        options: VOLUME_PADRAO,
      },
      {
        name: "pain",
        label: "Principal dor hoje",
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
      empresa("Loja / empresa", "Nome da loja"),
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
        label: "Volume mensal aproximado de pedidos",
        type: "select",
        required: true,
        options: ["até 100", "101–500", "501–2.000", "2.000+"],
      },
      {
        name: "pain",
        label: "Principal dor hoje",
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
        label: "CRM atual",
        type: "select",
        required: true,
        options: ["RD Station", "Pipedrive", "HubSpot", "Kommo", "Outro (especificar)"],
        otherOption: "Outro (especificar)",
      },
      {
        name: "leadVolume",
        label: "Volume mensal aproximado de leads",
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
        label: "Principal dor hoje",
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
      empresa("Produto / empresa", "Nome do produto ou da empresa"),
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
        label: "Modelo principal",
        type: "select",
        required: true,
        options: ["Lançamento", "Perpétuo", "Os dois"],
      },
      {
        name: "leadVolume",
        label: "Volume aproximado de leads no último ciclo ou no mês",
        type: "select",
        required: true,
        options: ["0–100", "101–500", "501–2.000", "2.000+"],
      },
      {
        name: "pain",
        label: "Principal dor hoje",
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
  "Ao enviar, você concorda com nossa [Política de Privacidade](privacidade).";

/** Link alternativo abaixo do botão. rich. */
export const formAltLink = "Prefere agendar direto? Marque um horário no [Cal.com](cal).";

export const formMessages = {
  required: "Preencha este campo.",
  selectRequired: "Escolha uma opção.",
  phone: "Informe um WhatsApp com DDD, por exemplo (11) 99999-9999.",
  sending: "Enviando…",
  failed:
    "Não foi possível enviar agora. Tente de novo em instantes ou fale com a gente pelo WhatsApp.",
};
