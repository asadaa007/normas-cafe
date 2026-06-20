import { locations } from "@/lib/data/locations";
import { siteConfig } from "@/lib/data/site";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    url: "https://normascafe.com",
    telephone: siteConfig.phone,
    foundingDate: "1956",
    servesCuisine: "Texas Comfort Food",
    priceRange: "$$",
    hasMenu: "https://normascafe.com/menu",
    logo: "https://normascafe.com/logo.webp",
    image: "https://normascafe.com/logo.webp",
    sameAs: Object.values(siteConfig.social),
    location: locations.map((loc) => ({
      "@type": "Restaurant",
      name: `Norma's Cafe - ${loc.name}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.address,
        addressLocality: loc.city,
        addressRegion: loc.state,
        postalCode: loc.zip,
        addressCountry: "US",
      },
      telephone: loc.phone,
      openingHours: "Mo-Su 07:00-20:00",
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
