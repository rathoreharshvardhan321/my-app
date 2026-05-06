/** Rich results–friendly org data; `site` comes from getSiteData() in layout. */
export default function InstituteJsonLd({ site }) {
  const addressLines = Array.isArray(site.addressLines) ? site.addressLines : [];
  const streetAddress =
    addressLines.length > 0 ? addressLines.slice(0, 2).join(", ") : null;

  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: `${site.name} ${site.subtitle}`,
    alternateName: site.name,
    description: site.description,
    telephone: site.phoneTel,
    ...(site.email ? { email: site.email } : {}),
    url: site.canonicalUrl,
    ...(streetAddress
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress,
            addressLocality: "Delhi",
            postalCode: "110086",
            addressRegion: "Delhi",
            addressCountry: "IN",
          },
        }
      : {}),
    areaServed: { "@type": "City", name: "Delhi" },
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
      opens: "09:00",
      closes: "21:00",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
