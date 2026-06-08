import { dealer, getDealerFullAddress, getGoogleMapsSearchUrl, getInstagramUrl } from "@/data/dealer";
import { getDealerTelephoneE164 } from "@/lib/dealer-contact";
import { getSiteUrl } from "@/lib/site";

export function LocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  const imagePath = dealer.showroomImage ?? dealer.logoSrc;

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: dealer.brandLabel,
    legalName: dealer.name,
    description: getLocalBusinessDescription(),
    url: siteUrl,
    telephone: getDealerTelephoneE164(),
    image: `${siteUrl}${imagePath}`,
    logo: `${siteUrl}${dealer.logoSrc}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: dealer.address,
      addressLocality: dealer.city,
      addressRegion: "Jambi",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "City",
      name: dealer.city,
    },
    brand: {
      "@type": "Brand",
      name: "Honda",
    },
    hasMap: getGoogleMapsSearchUrl(dealer),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "16:00",
      },
    ],
    sameAs: [getInstagramUrl(dealer.instagram)],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function getLocalBusinessDescription(): string {
  return `${dealer.brandLabel} — ${dealer.trustLabel} di ${getDealerFullAddress()}. Cek harga OTR, promo cicilan, stok motor, dan bengkel resmi. Konsultasi via WhatsApp.`;
}
