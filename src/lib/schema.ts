import { SITE_NAME, SITE_URL } from "../config/site";
import type { FaqItem, NicheContent } from "../content/types";
import { plain } from "./rich";

/** JSON-LD FAQPage a partir do FAQ da página. */
export function faqSchema(faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
    })),
  };
}

/** JSON-LD Service para uma página de nicho. */
export function serviceSchema(niche: NicheContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: niche.seo.ogTitle,
    description: niche.seo.description,
    url: `${SITE_URL}/${niche.slug}`,
    areaServed: "BR",
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "pt-BR",
  };
}
