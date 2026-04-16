import PageTemplate, { generateMetadata } from './[slug]/page'
import { getServerSideURL } from '@/utilities/getURL'

export default function HomePage(props: Parameters<typeof PageTemplate>[0]) {
  const baseURL = getServerSideURL()

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BePartnerLabs',
    url: baseURL,
    logo: `${baseURL}/favicon.svg`,
    sameAs: [],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BePartnerLabs',
    url: baseURL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseURL}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <PageTemplate {...props} />
    </>
  )
}

export { generateMetadata }
