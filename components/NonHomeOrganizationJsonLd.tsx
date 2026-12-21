"use client";

import { usePathname } from "next/navigation";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.veloracelace.com/#organization",
  name: "VELORACE LACE",
  legalName: "Guangzhou Ruiyuelai Trading Co., Ltd.",
  description: "B2B wholesale lace supplier coordinating custom development and wholesale production of embroidered lace and lace trim for fashion brands, bridal and accessories buyers worldwide.",
  url: "https://www.veloracelace.com",
  logo: "https://www.veloracelace.com/og.png",
  telephone: "+86 157 6795 6637",
  email: "sales@veloracelace.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guangzhou",
    addressRegion: "Guangdong",
    addressCountry: "CN"
  },
  areaServed: ["US", "EU", "GB", "AE", "SA"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "sales@veloracelace.com",
    telephone: "+86 157 6795 6637",
    availableLanguage: ["English", "Chinese"]
  },
  sameAs: ["https://wa.me/message/IXEEGXESENF6F1"]
};

export default function NonHomeOrganizationJsonLd() {
  // The homepage supplies its own Organization with the same @id.
  if (usePathname() === "/") return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />;
}
