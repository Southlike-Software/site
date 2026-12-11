import { PRICE_PLACEHOLDER } from "../../config/site";
import type { NicheContent } from "../types";
import {
  guarantees,
  integrationsDisclaimer,
  nicheCtaLabels,
  nicheHeroCtas,
  proofTitle,
  solutionListIntro,
  timelineTitle,
} from "./shared";

export const clinicas: NicheContent = {
  slug: "clinicas",
  name: "Clínicas",
  whatsappMessage:
    "Olá! Vim pelo site da Southlike e quero saber mais sobre a recepcionista com IA para clínicas.",

  seo: {
    title: "Recepcionista com IA para clínicas | Southlike Software",
    description:
      "IA que atende pacientes no WhatsApp, agenda consultas e reduz faltas, com integração a Feegow ou iClinic e cuidado de LGPD. Consulta gratuita de 30 minutos.",
    ogTitle: "Recepcionista com IA para clínicas",
    ogDescription:
      "Atendimento no WhatsApp, agendamento e redução de faltas, integrados ao seu sistema de gestão. Desenhado com boas práticas de LGPD.",
  },

  hero: {
    eyebrow: "Para clínicas",
    h1: "Quem atende o WhatsApp da sua clínica quando a recepção fecha?",
    subhead:
      "Uma recepcionista com IA que responde o paciente, agenda a consulta e reforça a presença na cadeira — integrada ao seu sistema de gestão, com cuidado de LGPD desde o primeiro fluxo.",
    ctas: nicheHeroCtas,
    trust: [
      "Implementação personalizada",
      "Suporte direto do fundador",
      "Garantia de 30 dias",
      "Boas práticas de LGPD",
    ],
  },

  problem: {
    title: "A agenda da clínica não pode depender só do horário da recepção.",
    paragraphs: [
      "O paciente manda mensagem à noite, no sábado ou no intervalo do almoço. Se ninguém responde, ele marca em outro lugar. Se responde tarde, a vaga boa já saiu. E, mesmo quando o horário é confirmado, a falta ainda abre um buraco no dia.",
    ],
    listIntro: "Situações que vemos com frequência:",
    items: [
      {
        lead: "WhatsApp parado fora do expediente.",
        text: "A recepção desliga o computador; o paciente segue no celular.",
      },
      {
        lead: "A equipe vive apagando incêndio.",
        text: "Remarcar, confirmar, responder “vocês atendem no convênio X?” e ainda atualizar o sistema no fim da conversa.",
      },
      {
        lead: "Falta na cadeira.",
        text: "Sem lembrete no canal certo, no momento certo, o no-show vira horário ocioso e fila de espera mal aproveitada.",
      },
      {
        lead: "Dado de paciente solto em ferramenta demais.",
        text: "Conversa no WhatsApp, ficha no sistema de gestão, confirmação no pessoal da recepcionista. Além de retrabalho, isso é risco de LGPD.",
      },
    ],
    closing:
      "O problema não é “falta de um robô”. É falta de um fluxo único de atendimento, agenda e cuidado com o dado de saúde.",
  },

  solution: {
    title: "O que a Southlike constrói para a sua clínica",
    intro:
      "Uma recepcionista com IA, no WhatsApp, alinhada à forma como a sua clínica já atende: especialidades, convênios, horários e regras de encaixe.",
    listIntro: solutionListIntro,
    bullets: [
      "Responde o paciente a qualquer hora, com as informações que vocês autorizarem (horários, especialidades, preparação para exame, endereço, formas de pagamento).",
      "Qualifica a demanda: novo paciente, retorno, remarcação, dúvida administrativa ou caso que precisa de pessoa.",
      "Propõe e confirma horários, de acordo com a agenda real, e registra o que foi combinado.",
      "Envia lembrete e pedido de confirmação para reduzir faltas, e avisa a equipe quando um horário é liberado.",
      "Transfere para a recepção ou para o atendimento humano quando o caso exige — com o histórico da conversa.",
      "Integra o fluxo ao sistema de gestão e à agenda que vocês já usam.",
    ],
    closing: [
      "Não substituímos a sua equipe. Tiramos dela o que é repetitivo, para que ela fique com acolhimento, casos sensíveis e a experiência na recepção.",
    ],
    lgpd: {
      title: "LGPD e dado de paciente",
      intro: [
        "Dado de saúde é dado sensível. A clínica continua como controladora dos dados dos pacientes; a Southlike atua como operadora, no que for necessário para prestar o serviço.",
      ],
      listIntro: "O que isso significa, na prática, no desenho da solução:",
      bullets: [
        "Coletamos e tratamos só o que o fluxo precisa para atender, agendar e confirmar — nada além disso.",
        "Não usamos conversas, prontuários ou dados de pacientes para treinar modelos públicos de IA.",
        "Acesso restrito: só quem precisa operar o sistema vê o que for necessário para a implementação e o suporte.",
        "Os dados ficam nos sistemas combinados com a clínica (por exemplo, Feegow, iClinic, WhatsApp Business e agenda), com armazenamento e trânsito alinhados a boas práticas de segurança.",
        "Formalizamos o tratamento em contrato, com um acordo de processamento de dados (DPA) e regras de confidencialidade.",
        "A clínica permanece responsável pelo aviso de privacidade aos pacientes, pelo registro de consentimento quando couber, e pelos direitos de acesso, correção e exclusão. Nós apoiamos o desenho do fluxo para que isso seja possível.",
      ],
      closing: [
        "Não afirmamos “certificação LGPD” nem selo que não exista. O compromisso é desenho cuidadoso, contrato claro e operação alinhada à lei.",
        // A copy original traz aqui uma nota de implementação ("a Política de
        // Privacidade precisa estar publicada antes desta página ir ao ar").
        // A página foi publicada junto; a nota virou o link abaixo.
        "Como tratamos os dados de quem navega e entra em contato por este site está na nossa [Política de Privacidade](privacidade).",
      ],
    },
  },

  how: {
    title: "Da conversa inicial à recepção no ar",
    steps: [
      {
        title: "Conversa",
        note: "consulta gratuita de 30 minutos",
        text: "Entendemos o tipo de clínica, o volume de mensagens, como a agenda funciona hoje e quais sistemas vocês já usam. Também alinhamos, logo de início, os pontos de LGPD que o projeto precisa respeitar.",
      },
      {
        title: "Diagnóstico",
        text: "Mapeamos o roteiro de atendimento (o que a IA pode responder, o que vai para a equipe), as regras de encaixe e as integrações. Você recebe um plano com escopo, prazo e investimento.",
      },
      {
        title: "Implementação",
        text: "Construímos o fluxo, integramos WhatsApp e sistema de gestão, testamos com a recepção e só então abrimos para o paciente. A equipe é treinada com o roteiro combinado.",
      },
    ],
    timelineTitle,
    timeline: [
      {
        when: "Semanas 1–2",
        title: "Análise e roteiro",
        text: "canais, regras de agenda, o que é dado necessário, scripts e tom de voz da clínica.",
      },
      {
        when: "Semanas 3–4",
        title: "Primeira versão no ar",
        text: "WhatsApp, agendamento básico, transferência para humano e testes internos.",
      },
      {
        when: "Mês 2",
        title: "Expansão",
        text: "lembretes, confirmação de presença, integração mais ampla com o sistema de gestão e ajustes de conversa.",
      },
      {
        when: "Mês 3",
        title: "Consolidação",
        text: "treinamento final, documentação da operação e rotina de acompanhamento.",
      },
    ],
  },

  integrations: {
    title: "A IA entra no stack da clínica, não o contrário",
    disclaimer: integrationsDisclaimer,
    items: ["WhatsApp Business", "Feegow", "iClinic", "Google Agenda"],
    closing:
      "Outros sistemas de gestão ou agendas entram na conversa de diagnóstico. Se a integração não for viável, falamos isso antes de fechar o escopo.",
  },

  offer: {
    title: "Pacotes para clínicas, com valor de partida",
    intro:
      "O modelo é um retainer mensal, com escopo fechado depois da consulta gratuita. Sem taxa escondida e sem cobrança por paciente ou por agendamento.",
    packages: [
      {
        name: "Recepcionista IA",
        price: PRICE_PLACEHOLDER,
        text: "Atendimento no WhatsApp, qualificação da demanda (novo, retorno, remarcação, dúvida), agendamento alinhado às regras da clínica e transferência para a equipe quando necessário.",
      },
      {
        name: "Clínica completa",
        price: PRICE_PLACEHOLDER,
        text: "Tudo do pacote Recepcionista IA, mais lembretes, confirmação de presença, rotina para reduzir faltas, integração com Feegow ou iClinic e dashboard de volume, agendamentos e no-shows.",
      },
    ],
    note: "O valor exato depende do número de unidades, especialidades, volume de conversas e profundidade da integração. Isso fica explícito na proposta.",
    included:
      "Incluso nos dois pacotes: implementação personalizada, suporte direto do fundador, treinamento da equipe e otimização contínua.",
  },

  founding: {
    title: "Condições de early adopter para as primeiras clínicas",
    intro:
      "Estamos selecionando as primeiras clínicas deste posicionamento para uma parceria Founding Partner. Como early adopter, você recebe condições diferenciadas em troca de um depoimento honesto sobre a operação no dia a dia.",
    bullets: [
      "Preço reduzido durante toda a parceria",
      "Acesso direto ao fundador",
      "Influência no que priorizamos em seguida (roteiros, integrações, relatórios)",
    ],
    closing: "Falamos da vaga na consulta, se houver encaixe. Sem fabricar escassez.",
    proofTitle,
    proof: [
      { tag: "[DEPOIMENTO]", text: "profissional da clínica, com autorização" },
      {
        tag: "[CASE]",
        text: "tipo de clínica, o que foi implementado e resultado real (por exemplo, tempo de resposta ou taxa de confirmação), somente com dado verificado",
      },
    ],
  },

  faq: [
    {
      q: "A IA substitui a recepcionista?",
      a: "Não. Ela cobre o que é repetitivo e o que chega fora do expediente: dúvida frequente, primeiro encaixe, confirmação. A equipe segue com acolhimento, exceções, casos clínicos sensíveis e tudo o que pede julgamento humano.",
    },
    {
      q: "E os dados dos pacientes, em relação à LGPD?",
      a: "A clínica é a controladora; a Southlike opera só o necessário para o serviço. Não usamos dado de paciente para treinar modelo público. O tratamento é formalizado em contrato (incluindo DPA), com minimização de dados e acesso restrito. O aviso de privacidade ao paciente e os direitos do titular continuam sob responsabilidade da clínica, com o nosso apoio no desenho do fluxo.",
    },
    {
      q: "Funciona com Feegow ou iClinic?",
      a: "Sim, essas são integrações prioritárias nesta oferta. Se a sua clínica usa outro sistema, avaliamos no diagnóstico se a conexão é viável e como ela entra no escopo.",
    },
    {
      q: "O que acontece quando o paciente quer falar com uma pessoa?",
      a: "A conversa é transferida para a recepção ou para o responsável combinado, com o histórico. A regra de quando transferir é sua: convênio específico, urgência, reclamação, menor de idade, entre outras.",
    },
    {
      q: "Como a solução ajuda a reduzir faltas?",
      a: "Com lembrete e pedido de confirmação no WhatsApp, no prazo combinado com vocês, e com aviso à equipe quando o paciente cancela ou não confirma — para que o horário possa ser reofertado.",
    },
    {
      q: "E se o sistema não funcionar como combinado?",
      a: "Vale a garantia de 30 dias: se em 30 dias o sistema não estiver funcionando conforme prometido, cancelamento imediato com reembolso integral. Se atrasarmos o prazo do escopo, o trabalho extra é por nossa conta.",
    },
  ],

  cta: {
    title: "Coloque a recepção da clínica no WhatsApp — com método e com cuidado com o dado.",
    text: "Solicite uma análise gratuita ou agende 30 minutos com o fundador. Vamos ver como vocês atendem hoje e o que dá para automatizar sem perder o tom da clínica.",
    ...nicheCtaLabels,
  },

  guarantees,
};
