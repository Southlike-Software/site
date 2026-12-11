/**
 * ROTEIROS DE VENDA — PLACEHOLDERS.
 *
 * Não encontramos roteiros reais da Southlike nem de clientes. Estes foram
 * escritos para a demonstração do VSL, no formato que uma equipe comercial
 * costuma usar (gatilho, o que fazer, o que não fazer). A loja é fictícia.
 *
 * Para trocar: edite os textos abaixo (ou substitua por roteiros reais,
 * mantendo os `id`s que src/data/demo.ts usa) e rode `bun run render`.
 * O vídeo mostra `name` e `rule` nos cartões de "Roteiro".
 */

export interface SalesScript {
  id: "atendimento" | "upsell-kit" | "recuperacao-1" | "objecao-frete" | "pos-venda" | "transbordo";
  placeholder: true;
  /** Nome curto, como o comercial chama o roteiro. */
  name: string;
  /** Quando usar. */
  trigger: string;
  /** A regra em uma frase, como aparece no vídeo. */
  rule: string;
  /** Exemplo de fala. */
  example: string;
  /** O que nunca fazer. */
  never: string;
}

export const salesScripts: SalesScript[] = [
  {
    id: "atendimento",
    placeholder: true,
    name: "Primeira resposta",
    trigger: "Dúvida de produto, tamanho ou prazo.",
    rule: "Responder a dúvida com dado real antes de qualquer oferta.",
    example: "Tem sim, o Vento 38 está em estoque. Comprando hoje, sai amanhã cedo.",
    never: "Responder sem consultar o estoque.",
  },
  {
    id: "upsell-kit",
    placeholder: true,
    name: "Kit iniciante",
    trigger: "Cliente decidiu pelo tênis de corrida.",
    rule: "Oferecer o kit com a meia uma vez, com o motivo. Recusou, segue sem insistir.",
    example: "Quem está começando costuma ter bolha nas primeiras semanas. No kit, a meia sai R$ 39,90 mais barata.",
    never: "Oferecer duas vezes ou dar desconto que não está na tabela.",
  },
  {
    id: "recuperacao-1",
    placeholder: true,
    name: "Recuperação, 1º contato",
    trigger: "Checkout aberto e não pago em 40 minutos.",
    rule: "Lembrar o que ficou no carrinho e perguntar o que travou. Sem desconto no primeiro contato.",
    example: "Seu kit ficou reservado até amanhã às 10h. Ficou alguma dúvida para fechar?",
    never: "Pressionar com urgência falsa.",
  },
  {
    id: "objecao-frete",
    placeholder: true,
    name: "Objeção: frete",
    trigger: "Cliente cita frete ou prazo de entrega.",
    rule: "Conferir a regra de frete para o CEP e explicar em uma frase.",
    example: "Para o seu CEP o frete é grátis acima de R$ 299, e o kit já passa disso.",
    never: "Prometer prazo que a transportadora não garante.",
  },
  {
    id: "pos-venda",
    placeholder: true,
    name: "Pós-venda",
    trigger: "7 dias depois da entrega.",
    rule: "Perguntar como foram os primeiros treinos e abrir espaço para troca.",
    example: "E aí, Carla, como foram os primeiros treinos com o Vento?",
    never: "Oferecer produto novo na mesma mensagem.",
  },
  {
    id: "transbordo",
    placeholder: true,
    name: "Passar para a equipe",
    trigger: "Reclamação, troca, pedido grande ou qualquer coisa fora do roteiro.",
    rule: "Passar para uma pessoa da equipe com o resumo e o histórico.",
    example: "Vou chamar a Bia, do nosso time, que resolve isso com você.",
    never: "Improvisar política que não está escrita.",
  },
];

export const scriptById = Object.fromEntries(salesScripts.map((s) => [s.id, s])) as Record<SalesScript["id"], SalesScript>;
