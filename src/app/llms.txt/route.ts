import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { getServerSideURL } from '@/utilities/getURL'

export const dynamic = 'force-static'
export const revalidate = 3600

export async function GET() {
  const payload = await getPayload({ config: configPromise })
  const baseURL = getServerSideURL()

  const [pagesResult, postsResult] = await Promise.all([
    payload.find({
      collection: 'pages',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true, meta: true },
    }),
    payload.find({
      collection: 'posts',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true, meta: true },
    }),
  ])

  // Separate primary pages from optional ones
  const primarySlugs = new Set(['home', 'services', 'about', 'contact'])
  const primaryPages = pagesResult.docs.filter((p) => primarySlugs.has(p.slug ?? ''))
  const otherPages = pagesResult.docs.filter((p) => !primarySlugs.has(p.slug ?? ''))

  const pageLink = (slug: string, title: string, desc?: string | null) => {
    const url = slug === 'home' ? baseURL : `${baseURL}/${slug}`
    return `- [${title}](${url})${desc ? `: ${desc}` : ''}`
  }

  const postLink = (slug: string, title: string, desc?: string | null) =>
    `- [${title}](${baseURL}/posts/${slug}.md)${desc ? `: ${desc}` : ''}`

  const lines: string[] = [
    '# BePartnerLabs',
    '',
    '> Technology consulting and digital transformation partner for businesses seeking measurable growth through technology.',
    '',
    '## Core pages',
    '',
    ...primaryPages.map((p) =>
      pageLink(p.slug ?? '', p.meta?.title ?? p.slug ?? '', p.meta?.description),
    ),
    '',
    '## Blog posts',
    '',
    ...(postsResult.docs.length > 0
      ? postsResult.docs.map((p) =>
          postLink(p.slug ?? '', p.meta?.title ?? p.slug ?? '', p.meta?.description),
        )
      : ['- No posts published yet.']),
  ]

  // Optional section — other pages not worth primary context window
  if (otherPages.length > 0) {
    lines.push('', '## Optional', '')
    otherPages.forEach((p) => {
      lines.push(pageLink(p.slug ?? '', p.meta?.title ?? p.slug ?? '', p.meta?.description))
    })
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
