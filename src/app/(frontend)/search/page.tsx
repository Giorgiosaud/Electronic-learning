import type { Metadata } from 'next/types'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import { SearchIcon, ArrowRight, FileText } from 'lucide-react'
import { Search } from '@/search/Component'
import PageClient from './page.client'
import type { CardPostData } from '@/components/common/Card'

type Args = {
  searchParams: Promise<{ q: string }>
}

export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { q: query } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const results = await payload.find({
    collection: 'search',
    depth: 1,
    limit: 18,
    select: { title: true, slug: true, categories: true, meta: true },
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              { title: { like: query } },
              { 'meta.description': { like: query } },
              { 'meta.title': { like: query } },
              { slug: { like: query } },
            ],
          },
        }
      : {}),
  })

  const docs = results.docs as CardPostData[]

  return (
    <div className="min-h-screen">
      <PageClient />

      {/* Hero */}
      <section className="bg-bpl-dark-green text-white pt-32 pb-16">
        <div className="container max-w-3xl">
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4">
            Search
          </p>
          <h1 className="text-[length:var(--text-4xl)] font-bold leading-tight mb-8">
            {query ? (
              <>Results for <em className="not-italic text-bpl-mint">"{query}"</em></>
            ) : (
              'What are you looking for?'
            )}
          </h1>

          {/* Search input */}
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
            <Search className="w-full bg-white/10 border border-white/20 rounded-full pl-12 pr-6 py-3.5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-bpl-mint/50 focus:border-bpl-mint/50 transition-all" />
          </div>

          {query && (
            <p className="mt-4 text-white/60 text-sm">
              {docs.length > 0
                ? `${docs.length} result${docs.length !== 1 ? 's' : ''} found`
                : 'No results found'}
            </p>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="bg-bpl-cream py-16">
        <div className="container max-w-3xl">
          {docs.length > 0 ? (
            <ul className="flex flex-col gap-4 list-none p-0 scroll-stagger">
              {docs.map((doc, i) => {
                const title = doc.meta?.title ?? (doc as any).title ?? 'Untitled'
                const description = doc.meta?.description
                const slug = (doc as any).slug

                return (
                  <li key={i}>
                    <Link
                      href={`/posts/${slug}`}
                      className="group flex items-start gap-4 bg-white rounded-2xl p-6 hover:shadow-md transition-all duration-200 border border-black/5 hover:border-bpl-mint/30"
                    >
                      <div className="w-10 h-10 rounded-full bg-bpl-mint/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-bpl-mint/30 transition-colors">
                        <FileText className="w-5 h-5 text-bpl-dark-green" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="font-bold text-bpl-dark-green text-base group-hover:text-bpl-mint transition-colors truncate">
                          {title}
                        </h2>
                        {description && (
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2 no-measure">{description}</p>
                        )}
                        <p className="text-xs text-bpl-mint font-medium mt-2">
                          /posts/{slug}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-bpl-mint shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : query ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-bpl-mint/15 flex items-center justify-center mx-auto mb-6">
                <SearchIcon className="w-8 h-8 text-bpl-dark-green/40" />
              </div>
              <h2 className="text-xl font-bold text-bpl-dark-green mb-2">No results found</h2>
              <p className="text-gray-500 mb-8">
                Try different keywords or browse all posts.
              </p>
              <Link
                href="/posts"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bpl-dark-green text-white text-sm font-semibold hover:bg-bpl-dark-green/90 transition-colors"
              >
                Browse all posts <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <SearchIcon className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-sm">Start typing to search</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Search | BePartnerLabs',
    description: 'Search pages and posts on BePartnerLabs.',
  }
}
