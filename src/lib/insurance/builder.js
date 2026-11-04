// Κοινός κατασκευαστής JSON-LD για τις σελίδες ασφάλισης. Plain JS χωρίς alias imports,
// ώστε να τον διαβάζει και το scripts/prerender-seo.mjs.
export const SITE_URL = "https://omnisure.gr";

export function buildJsonLd(cfg) {
  const url = `${SITE_URL}${cfg.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: cfg.service.name,
        serviceType: cfg.service.serviceType,
        description: cfg.seo.description,
        url,
        provider: {
          "@type": "InsuranceAgency",
          "@id": `${SITE_URL}/`,
          name: "Omnisure I.K.E.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Κουγιουμτζόγλου 64",
            addressLocality: "Ελευσίνα",
            addressRegion: "Αττική",
            postalCode: "19200",
            addressCountry: "GR",
          },
        },
        areaServed: [{ "@type": "AdministrativeArea", name: "Αττική" }, { "@type": "Country", name: "Ελλάδα" }],
        availableChannel: { "@type": "ServiceChannel", serviceUrl: `${SITE_URL}/contact`, availableLanguage: "el-GR" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: "el-GR",
        mainEntity: cfg.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Αρχική", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Ασφαλιστικές Λύσεις", item: `${SITE_URL}/insurance-solutions` },
          { "@type": "ListItem", position: 3, name: cfg.breadcrumb, item: url },
        ],
      },
    ],
  };
}
