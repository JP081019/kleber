import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, site.url).href;
  const image = new URL(site.assets.socialImage, site.url).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: site.name,
      url,
      title,
      description,
      images: [{ url: image, alt: "Kleber Moreira" }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [image],
    },
  };
}

// Somente informações já apresentadas no conteúdo aprovado da página inicial.
export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: `${site.url}/`,
      name: "Kleber Moreira | Psicanalista — Terapia Online para Adultos",
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#person` },
      mainEntity: { "@id": `${site.url}/#service` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: "Psicanalista",
      url: `${site.url}/#sobre`,
      image: new URL(site.assets.socialImage, site.url).href,
      sameAs: [site.instagram, site.linktree],
    },
    {
      "@type": "Service",
      "@id": `${site.url}/#service`,
      name: "Terapia de base psicanalítica para adultos",
      description: "Atendimento 100% on-line para adultos, pelo Google Meet.",
      provider: { "@id": `${site.url}/#person` },
      url: `${site.url}/#atendimento`,
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${site.url}/#contato`,
      },
    },
  ],
};
