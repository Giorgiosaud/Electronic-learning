/**
 * Markdown endpoint for blog posts: /posts/[slug].md
 * Consumed by LLMs and AI agents. Strips UI, preserves semantic content.
 * Listed in /llms.txt as the canonical LLM-readable version of each post.
 */
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ 'slug.md': string }> }

/** Recursively extract plain text from Payload Lexical richText JSON */
function lexicalToMarkdown(node: any, depth = 0): string {
  if (!node) return ''

  if (node.type === 'text') {
    let t: string = node.text ?? ''
    if (node.format & 1) t = `**${t}**`   // bold
    if (node.format & 2) t = `*${t}*`     // italic
    if (node.format & 8) t = `\`${t}\``   // code
    return t
  }

  const children: string = (node.children ?? []).map((c: any) => lexicalToMarkdown(c, depth)).join('')

  switch (node.type) {
    case 'root':        return children
    case 'paragraph':   return children ? `${children}\n\n` : ''
    case 'heading': {
      const level = node.tag ?? 'h2'
      const hashes = '#'.repeat(parseInt(level.replace('h', ''), 10))
      return `${hashes} ${children}\n\n`
    }
    case 'list': {
      const items = (node.children ?? [])
        .map((item: any) => {
          const text = lexicalToMarkdown(item, depth + 1).trim()
          const prefix = node.listType === 'number' ? '1.' : '-'
          return `${'  '.repeat(depth)}${prefix} ${text}`
        })
        .join('\n')
      return `${items}\n\n`
    }
    case 'listitem':    return children
    case 'quote':       return `> ${children.trim()}\n\n`
    case 'code':        return `\`\`\`\n${children.trim()}\n\`\`\`\n\n`
    case 'link': {
      const url = node.fields?.url ?? node.url ?? '#'
      return `[${children}](${url})`
    }
    case 'horizontalrule': return `---\n\n`
    default:            return children
  }
}

export async function GET(_req: Request, { params }: Params) {
  const { isEnabled: draft } = await draftMode()
  const rawParam = (await params)['slug.md']
  const slug = rawParam.replace(/\.md$/, '')

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    where: { slug: { equals: slug } },
  })

  const post = result.docs?.[0]
  if (!post) return new Response('Not found', { status: 404 })

  const title = post.meta?.title ?? post.title ?? slug
  const description = post.meta?.description ?? ''
  const publishedAt = post.publishedAt
    ? new Date(post.publishedAt).toISOString().split('T')[0]
    : null

  const lines: string[] = [
    `# ${title}`,
    '',
  ]

  if (publishedAt) lines.push(`*Published: ${publishedAt}*`, '')
  if (description) lines.push(`> ${description}`, '')

  if (post.content) {
    lines.push('---', '', lexicalToMarkdown(post.content).trim())
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
