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
    areaServed: {
      '@type': 'City',
      name: 'The Villages',
      containedInPlace: { '@type': 'State', name: 'Florida' }
    },
    founder: { '@type': 'Person', name: site.ownerName },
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
            url: `${pageUrl}#${s.id}`,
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
  post: { title: string; description: string; url: string; published: Date; updated?: Date; image?: string; category: string }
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
    author: { '@type': 'Person', name: site.ownerName, url: new URL('/about/', siteUrl).href },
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
export function webPageSchema(siteUrl: URL, pageUrl: string, type: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${siteUrl.href}#website` },
    about: { '@id': `${siteUrl.href}#business` }
  };
}
