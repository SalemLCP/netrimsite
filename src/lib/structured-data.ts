export const structuredData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Netrim",
    description:
      "Agence Digitale Innovante spécialisée dans la création de sites web modernes et performants",
    url: "https://netrim.com",
    logo: "https://netrim.com/white-logo.png",
    sameAs: [
      "https://twitter.com/netrim",
      "https://linkedin.com/company/netrim",
      "https://github.com/netrim",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+33-1-23-45-67-89",
      contactType: "customer service",
      email: "contact@netrim.com",
      availableLanguage: ["French", "English"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Avenue des Champs-Élysées",
      addressLocality: "Paris",
      postalCode: "75008",
      addressCountry: "FR",
    },
  },

  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Netrim",
    url: "https://netrim.com",
    description:
      "Agence Digitale Innovante - Création de sites web modernes et performants",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://netrim.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  },

  service: {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Web Development & Design",
    provider: {
      "@type": "Organization",
      name: "Netrim",
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Digitaux",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Design UI/UX",
            description: "Interfaces modernes et intuitives",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Développement Web",
            description: "Applications web performantes",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Développement Mobile",
            description: "Applications mobiles natives",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-commerce",
            description: "Solutions de vente en ligne",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SEO & Marketing",
            description: "Optimisation et stratégie digitale",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Maintenance",
            description: "Support technique 24/7",
          },
        },
      ],
    },
  },
};
