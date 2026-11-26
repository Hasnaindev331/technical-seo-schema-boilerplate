/**
 * Technical SEO JSON-LD Structured Data Generator
 * Supports Organization, Product/Offer, and FAQPage Schemas
 */

export function generateOrganizationSchema({ name, url, logo, sameAs = [] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    logo,
    sameAs,
  };
}

export function generateProductSchema({ name, description, image, sku, price, currency = "USD", url }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image,
    sku,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: currency,
      price,
      availability: "https://schema.org/InStock",
    },
  };
}

export function generateFAQSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}
