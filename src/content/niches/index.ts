import type { NicheContent, NicheSlug } from "../types";
import { agencias } from "./agencias";
import { clinicas } from "./clinicas";
import { ecommerce } from "./ecommerce";
import { produtosDigitais } from "./produtos-digitais";

/** Na ordem da navegação. */
export const niches: NicheContent[] = [clinicas, ecommerce, agencias, produtosDigitais];

export const nicheBySlug: Record<NicheSlug, NicheContent> = {
  clinicas,
  ecommerce,
  agencias,
  "produtos-digitais": produtosDigitais,
};
