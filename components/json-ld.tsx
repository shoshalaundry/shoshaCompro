import React from "react";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

export default function JsonLd() {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://shosha-laundry.com";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SHO-SHA LAUNDRY",
    url: baseUrl,
    logo: `${baseUrl}/assets/ic_logo.webp`,
    description:
      "Layanan laundry modern 24 jam dengan mesin cuci komersial berstandar industri dan pembayaran QRIS otomatis di 10 cabang Jakarta.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Pahlawan No.34, RT.1/RW.5, Sukabumi Selatan",
      addressLocality: "Jakarta Barat",
      addressRegion: "DKI Jakarta",
      postalCode: "11560",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${CONTACT_CONFIG.WA_CS}`,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
    },
    sameAs: [
      CONTACT_CONFIG.INSTAGRAM_URL,
      CONTACT_CONFIG.FACEBOOK_URL,
      buildWaUrl(CONTACT_CONFIG.WA_ADMIN),
    ],
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    name: "SHO-SHA LAUNDRY",
    image: `${baseUrl}/assets/logo2.webp`,
    telephone: `+${CONTACT_CONFIG.WA_CS}`,
    url: baseUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Pahlawan No.34, RT.1/RW.5, Sukabumi Selatan",
      addressLocality: "Jakarta Barat",
      addressRegion: "DKI Jakarta",
      postalCode: "11560",
      addressCountry: "ID",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
    </>
  );
}
