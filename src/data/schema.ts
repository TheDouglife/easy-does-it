import { site, plans } from './site';
import { faqs } from './faqs';
import { services } from './services';

const offer = (p: { title: string; blurb: string; first: number; extra: number }, serviceName: string) => ({
  '@type': 'Offer',
  name: p.title,
  description: p.blurb,
  priceSpecification: [
    { '@type': 'UnitPriceSpecification', price: p.first, priceCurrency: 'USD', unitCode: 'HUR', name: 'First hour' },
    { '@type': 'UnitPriceSpecification', price: p.extra, priceCurrency: 'USD', unitCode: 'HUR', name: 'Each additional hour' }
  ],
  itemOffered: { '@type': 'Service', name: serviceName, areaServed: site.area }
});

const planOffers = () => [
  offer(plans.home, 'In-home computer repair and tech help'),
  offer(plans.remote, 'Remote computer support')
];

/** ProfessionalService (LocalBusiness) structured data for a service-area business. */
export function businessSchema(siteUrl: URL, logoUrl: string, imageUrl: string) {
  const url = siteUrl.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${url}#business`,
    name: site.name,
    description: `In-home and phone and internet computer repair and tech help for residents of ${site.area}.`,
    url,
    logo: logoUrl,
    image: imageUrl,
    email: site.email,
    ...(site.phoneE164 ? { telephone: site.phoneE164 } : {}),
    priceRange: '$$',
    paymentAccepted: 'Cash, Credit Card, Debit Card, Contactless',
    areaServed: areaServedNodes(),
    founder: personRef(siteUrl),
    knowsAbout: services.map((s) => s.title),
    parentOrganization: { '@type': 'Organization', name: site.parent },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:00'
      }
    ],
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    makesOffer: planOffers()
  };
}

/** Service + OfferCatalog for the Services page, built from the same plans data. */
export function servicesSchema(siteUrl: URL, pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Computer repair and tech help',
    serviceType: 'Computer repair and IT support',
    url: pageUrl,
    provider: { '@type': 'ProfessionalService', '@id': `${siteUrl.href}#business`, name: site.name },
    areaServed: { '@type': 'Place', name: site.area },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${site.name} services`,
      itemListElement: [
        ...planOffers(),
        ...services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.summary,
            url: new URL(`/services/${s.id}/`, siteUrl).href,
            areaServed: site.area
          }
        }))
      ]
    }
  };
}

/** BreadcrumbList: Home → this page. */
export function breadcrumbSchema(siteUrl: URL, pageName: string, pageUrl: string, parent?: { name: string; url: string }) {
  const trail = [{ name: 'Home', url: siteUrl.href }, ...(parent ? [parent] : []), { name: pageName, url: pageUrl }];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: t.url }))
  };
}

/** BlogPosting for a single article. */
export function blogPostingSchema(
  siteUrl: URL,
  post: { title: string; description: string; url: string; published: Date; updated?: Date; image?: string; category: string; about?: string[] }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${post.url}#article`,
    mainEntityOfPage: post.url,
    headline: post.title,
    description: post.description,
    datePublished: post.published.toISOString(),
    dateModified: (post.updated ?? post.published).toISOString(),
    ...(post.image ? { image: post.image } : {}),
    articleSection: post.category,
    inLanguage: 'en-US',
    author: personRef(siteUrl),
    ...(post.about?.length ? { about: post.about.map((u) => ({ '@type': 'Service', url: u, '@id': `${u}#service` })) } : {}),
    publisher: { '@id': `${siteUrl.href}#business` },
    isPartOf: { '@id': `${siteUrl.href}#website` }
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
}

/** WebSite: names the site for search results. Home page only. */
export function webSiteSchema(siteUrl: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl.href}#website`,
    name: site.name,
    url: siteUrl.href,
    inLanguage: 'en-US',
    publisher: { '@id': `${siteUrl.href}#business` }
  };
}

/** WebPage (or AboutPage, ContactPage…) tied to the site and the business. */
export function webPageSchema(siteUrl: URL, pageUrl: string, type: string, name: string, description: string, mainEntityId?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${siteUrl.href}#website` },
    about: { '@id': `${siteUrl.href}#business` },
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {})
  };
}

/** The owner, as one Person node referenced everywhere (business founder, blog author, About page). */
export function personRef(siteUrl: URL) {
  return {
    '@type': 'Person',
    '@id': `${siteUrl.href}#owner`,
    name: site.ownerName,
    jobTitle: 'Owner and technician',
    url: new URL('/about/', siteUrl).href,
    worksFor: { '@id': `${siteUrl.href}#business` },
    knowsAbout: ['Computer repair', 'Wi-Fi and home networks', 'Virus and scam protection', 'Smart TVs and streaming', 'iPhone, iPad and Android']
  };
}

// ---------------------------------------------------------------------------
// Service pages and the location page.

/** Where the business works, in schema.org terms: The Villages and the three counties it spans. */
export function areaServedNodes() {
  return [
    {
      '@type': 'City',
      name: 'The Villages',
      containedInPlace: { '@type': 'State', name: 'Florida' },
      geo: { '@type': 'GeoCoordinates', latitude: 28.93, longitude: -81.99 }
    },
    { '@type': 'AdministrativeArea', name: 'Sumter County, Florida' },
    { '@type': 'AdministrativeArea', name: 'Lake County, Florida' },
    { '@type': 'AdministrativeArea', name: 'Marion County, Florida' }
  ];
}

/** Short reference to the business (full node lives on the home and location pages). */
export function providerRef(siteUrl: URL) {
  return {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl.href}#business`,
    name: site.name,
    url: siteUrl.href,
    ...(site.phoneE164 ? { telephone: site.phoneE164 } : {}),
    email: site.email,
    priceRange: '$$'
  };
}

type PlanLike = { title: string; blurb: string; first: number; extra: number };

/** Service node for one service page. */
export function serviceSchema(
  siteUrl: URL,
  pageUrl: string,
  s: { id: string; title: string; summary: string; jobs: string[]; where: ('home' | 'remote')[] },
  page: { serviceType: string; heading: string; related: string[]; image?: string },
  relatedUrls: { name: string; url: string }[]
) {
  const chosen: { plan: PlanLike; channel: object }[] = [];
  if (s.where.includes('home'))
    chosen.push({
      plan: plans.home,
      channel: {
        '@type': 'ServiceChannel',
        name: 'In-home visit',
        description: 'We come to your home. No trip charge anywhere in The Villages.',
        ...(site.phoneE164 ? { servicePhone: { '@type': 'ContactPoint', telephone: site.phoneE164, contactType: 'customer service' } } : {})
      }
    });
  if (s.where.includes('remote'))
    chosen.push({
      plan: plans.remote,
      channel: {
        '@type': 'ServiceChannel',
        name: 'Phone and internet (remote) help',
        description: 'We connect securely to your computer while you watch.',
        ...(site.phoneE164 ? { servicePhone: { '@type': 'ContactPoint', telephone: site.phoneE164, contactType: 'customer service' } } : {}),
        serviceUrl: pageUrl
      }
    });

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: s.title,
    serviceType: page.serviceType,
    category: 'Computer repair and IT support',
    description: s.summary,
    url: pageUrl,
    ...(page.image ? { image: page.image } : {}),
    provider: providerRef(siteUrl),
    areaServed: areaServedNodes(),
    audience: { '@type': 'Audience', audienceType: 'Residents of The Villages, Florida', geographicArea: { '@type': 'City', name: 'The Villages' } },
    availableChannel: chosen.map((c) => c.channel),
    termsOfService: new URL('/terms/', siteUrl).href,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${s.title}: common jobs`,
      itemListElement: s.jobs.map((j) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: j } }))
    },
    offers: chosen.map(({ plan }) => ({
      '@type': 'Offer',
      name: `${s.title}: ${plan.title}`,
      description: plan.blurb,
      url: pageUrl,
      priceCurrency: 'USD',
      price: plan.first,
      availability: 'https://schema.org/InStock',
      areaServed: { '@type': 'City', name: 'The Villages' },
      priceSpecification: [
        { '@type': 'UnitPriceSpecification', price: plan.first, priceCurrency: 'USD', unitCode: 'HUR', name: 'First hour (minimum)' },
        { '@type': 'UnitPriceSpecification', price: plan.extra, priceCurrency: 'USD', unitCode: 'HUR', name: 'Each additional hour' }
      ],
      seller: { '@id': `${siteUrl.href}#business` }
    })),
    isRelatedTo: relatedUrls.map((r) => ({ '@type': 'Service', name: r.name, url: r.url }))
  };
}

/** FAQPage from any question list (must match what is visible on the page). */
export function faqListSchema(pageUrl: string, list: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  };
}

/** ItemList of links (e.g. every service page from the location page). */
export function itemListSchema(pageUrl: string, name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${pageUrl}#services`,
    name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: it.url }))
  };
}
