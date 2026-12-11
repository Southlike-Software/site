import { CNPJ, EMAIL, SITE_NAME, SITE_URL } from "../config/site";
import { entity } from "../content/entity";
import type { FaqItem, NicheContent } from "../content/types";
import { plain } from "./rich";

/**
 * Dados estruturados (schema.org, JSON-LD). Cada página publica um único
 * @graph: organização, site, a própria página e o que for específico dela.
 * Os nós se referem uns aos outros por @id, para buscadores e assistentes de
 * IA ligarem tudo à mesma entidade.
 */

export type SchemaNode = Record<string, unknown>;

/** URL absoluta, sem barra no fim (igual ao canonical), a partir de um caminho. */
export function pageUrl(path: string): string {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  return `${SITE_URL}${clean || "/"}`;
}

export const ids = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/sobre#marcus-quirino`,
  logo: `${SITE_URL}/#logo`,
  blog: `${SITE_URL}/blog#blog`,
  webpage: (path: string) => `${pageUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${pageUrl(path)}#breadcrumb`,
  service: (slug: string) => `${pageUrl(`/${slug}`)}#service`,
};

export function organizationSchema(): SchemaNode {
  return {
    "@type": "Organization",
    "@id": ids.organization,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": ids.logo,
      url: `${SITE_URL}/southlike-logo.png`,
      width: 500,
      height: 500,
      caption: SITE_NAME,
    },
    image: { "@id": ids.logo },
    description: entity.description,
    email: EMAIL,
    taxID: CNPJ,
    foundingLocation: { "@type": "Country", name: "Brasil" },
    areaServed: { "@type": "Country", name: "Brasil" },
    knowsAbout: entity.topics,
    founder: { "@id": ids.founder },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: EMAIL,
      areaServed: "BR",
      availableLanguage: "pt-BR",
    },
    sameAs: entity.sameAs,
  };
}

export function founderSchema(): SchemaNode {
  return {
    "@type": "Person",
    "@id": ids.founder,
    name: entity.founder.name,
    jobTitle: entity.founder.jobTitle,
    description: entity.founder.description,
    worksFor: { "@id": ids.organization },
    url: pageUrl("/sobre"),
  };
}

export function websiteSchema(): SchemaNode {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: entity.description,
    inLanguage: "pt-BR",
    publisher: { "@id": ids.organization },
  };
}

export type PageType = "WebPage" | "AboutPage" | "CollectionPage";

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList; "Início" entra sozinho como primeiro item. */
export function breadcrumbSchema(path: string, trail: Crumb[]): SchemaNode {
  const items = [{ name: "Início", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": ids.breadcrumb(path),
    itemListElement: items.map((item, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function webPageSchema(opts: {
  path: string;
  type: PageType;
  name: string;
  description?: string;
  image: string;
  hasBreadcrumb: boolean;
}): SchemaNode {
  return {
    "@type": opts.type,
    "@id": ids.webpage(opts.path),
    url: pageUrl(opts.path),
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: "pt-BR",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.organization },
    primaryImageOfPage: { "@type": "ImageObject", url: opts.image, width: 1200, height: 630 },
    ...(opts.hasBreadcrumb ? { breadcrumb: { "@id": ids.breadcrumb(opts.path) } } : {}),
  };
}

/** FAQPage a partir do FAQ visível da página. */
export function faqSchema(faq: FaqItem[], path: string): SchemaNode {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl(path)}#faq`,
    isPartOf: { "@id": ids.webpage(path) },
    inLanguage: "pt-BR",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
    })),
  };
}

/** Service de uma página de nicho, com os dois pacotes como catálogo. */
export function serviceSchema(niche: NicheContent): SchemaNode {
  const path = `/${niche.slug}`;
  return {
    "@type": "Service",
    "@id": ids.service(niche.slug),
    name: niche.seo.ogTitle,
    serviceType: niche.service,
    description: niche.seo.description,
    url: pageUrl(path),
    mainEntityOfPage: { "@id": ids.webpage(path) },
    provider: { "@id": ids.organization },
    areaServed: { "@type": "Country", name: "Brasil" },
    audience: { "@type": "BusinessAudience", audienceType: niche.name },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Pacotes: ${niche.seo.ogTitle}`,
      itemListElement: niche.packages.map((pack) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: pack.name, description: pack.text },
      })),
    },
  };
}

/** Lista dos serviços (página /servicos). */
export function serviceListSchema(niches: NicheContent[]): SchemaNode {
  return {
    "@type": "ItemList",
    "@id": `${pageUrl("/servicos")}#servicos`,
    name: "Serviços da Southlike Software",
    itemListElement: niches.map((niche, n) => {
      // a página do serviço é outra; aqui basta a url
      const { mainEntityOfPage: _, ...service } = serviceSchema(niche);
      return { "@type": "ListItem", position: n + 1, item: service };
    }),
  };
}

/** Junta os nós num único JSON-LD e escapa "<" para não fechar o <script>. */
export function graphJson(nodes: SchemaNode[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}
