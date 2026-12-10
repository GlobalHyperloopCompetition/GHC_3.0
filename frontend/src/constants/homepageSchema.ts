// schema.org structured data rendered as JSON-LD on the home page.

export const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ghciitm.com/#organization",
      name: "Global Hyperloop Competition",
      alternateName: "GHC",
      url: "https://ghciitm.com",
      description:
        "The Global Hyperloop Competition brings together student teams to advance Hyperloop engineering, research and innovation.",
      parentOrganization: {
        "@type": "EducationalOrganization",
        name: "Indian Institute of Technology Madras",
        alternateName: "IIT Madras",
        url: "https://www.iitm.ac.in",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ghciitm.com/#website",
      url: "https://ghciitm.com",
      name: "Global Hyperloop Competition",
      publisher: {
        "@id": "https://ghciitm.com/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};
