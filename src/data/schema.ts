import { site, plans } from './site';
import { faqs } from './faqs';

/** ProfessionalService (LocalBusiness) structured data for a service-area business. */
export function businessSchema(siteUrl: URL, logoUrl: string, imageUrl: string) {
  const url = siteUrl.href;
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
    areaServed: { '@type': 'Place', name: site.area },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:00'
      }
    ],
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    makesOffer: [
      offer(plans.home, 'In-home computer repair and tech help'),
      offer(plans.remote, 'Remote computer support')
    ]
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
