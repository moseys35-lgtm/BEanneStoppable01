import { copy } from "@/lib/copy"
import { images, site, siteUrl, socials } from "@/lib/site"

export function StructuredData() {
  const businessId = `${siteUrl}/#business`

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        inLanguage: "en-KE",
        publisher: { "@id": businessId },
      },
      {
        "@type": "HealthClub",
        "@id": businessId,
        name: site.name,
        alternateName: "Be Anne Stoppable",
        description: copy.hero.subheadline,
        url: siteUrl,
        image: [images.hero, images.about, ...images.gallery.map((item) => item.src)],
        logo: images.hero,
        telephone: "+254726443505",
        email: site.email,
        currenciesAccepted: "KES",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Eldoret",
          addressRegion: "Uasin Gishu County",
          addressCountry: "KE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 0.5143,
          longitude: 35.2698,
        },
        areaServed: [
          { "@type": "City", name: "Eldoret" },
          { "@type": "AdministrativeArea", name: "Uasin Gishu County" },
          { "@type": "Country", name: "Kenya" },
        ],
        founder: {
          "@type": "Person",
          name: "Anne",
          jobTitle: "Personal Trainer & Fitness Coach",
          worksFor: { "@id": businessId },
        },
        sameAs: socials.map((item) => item.href),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Personal training and coaching services",
          itemListElement: copy.services.items.map((item, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: item.title,
              description: item.description,
              provider: { "@id": businessId },
              areaServed: [
                { "@type": "City", name: "Eldoret" },
                { "@type": "Country", name: "Kenya" },
              ],
            },
          })),
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  )
}
