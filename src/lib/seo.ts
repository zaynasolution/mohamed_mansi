import { content, profile, type Language } from '../data/portfolio.ts'

export function structuredData(language: Language) {
  const text = content[language]
  const personId = `${profile.siteUrl}#mansy`
  return {
    '@context': 'https://schema.org', '@type': 'Person', '@id': personId,
    name: text.name, alternateName: content[language === 'en' ? 'ar' : 'en'].name,
    url: profile.siteUrl || undefined, jobTitle: text.roles.join(' / '),
    description: text.meta.description, email: profile.email,
    telephone: profile.phones.map((phone) => phone.href),
    homeLocation: { '@type': 'Place', name: text.location },
    hasOfferCatalog: [
      {
        '@type': 'OfferCatalog', name: text.services.title.replace(/\n/g, ' '),
        itemListElement: text.services.items.map((service) => ({
          '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title, provider: { '@id': personId } },
        })),
      },
      {
        '@type': 'OfferCatalog', name: text.courses.eyebrow,
        itemListElement: text.courses.items.map((course) => ({
          '@type': 'Offer', itemOffered: { '@type': 'Course', name: course.title, description: course.description, provider: { '@id': personId } },
        })),
      },
    ],
  }
}
