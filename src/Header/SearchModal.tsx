'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SearchIcon, X, ArrowRight, FileText, Loader2 } from 'lucide-react'
import { useDebounce } from '@/utilities/useDebounce'
import Link from 'next/link'

type SearchResult = {
  id: string
  title: string
  slug: string
  meta?: { description?: string; title?: string }
  categories?: { title: string }[]
}

export const SearchModal: React.FC = () => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const debouncedQuery = useDebounce(query, 250)

  // Open / close
  const openModal = useCallback(() => {
    setOpen(true)
    dialogRef.current?.showModal()
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [])

  const closeModal = useCallback(() => {
    setOpen(false)
    setQuery('')
    setResults([])
    setActiveIndex(-1)
    dialogRef.current?.close()
  }, [])

  // CMD+K / Ctrl+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        open ? closeModal() : openModal()
      }
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, openModal, closeModal])

  // Fetch results
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([])
      setLoading(false)
      return
    }
    setLoading(true)
    const params = new URLSearchParams({
      where: JSON.stringify({
        or: [
          { title: { like: debouncedQuery } },
          { 'meta.title': { like: debouncedQuery } },
          { 'meta.description': { like: debouncedQuery } },
        ],
      }),
      limit: '6',
      depth: '0',
    })
    fetch(`/api/search?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setResults(data?.docs ?? [])
        setActiveIndex(-1)
      })
      .finally(() => setLoading(false))
  }, [debouncedQuery])

  // Keyboard navigation inside list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && results[activeIndex]) {
        router.push(`/posts/${results[activeIndex].slug}`)
        closeModal()
      } else if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query)}`)
        closeModal()
      }
    }
  }

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) closeModal()
  }

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={openModal}
        aria-label="Search (⌘K)"
        className="group flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm text-muted-foreground"
      >
        <SearchIcon className="w-4 h-4" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 font-mono text-[10px] px-1.5 py-0.5 rounded border border-black/15 bg-white/60 dark:bg-white/10 dark:border-white/15">
          ⌘K
        </kbd>
      </button>

      {/* Native dialog */}
      <dialog
        ref={dialogRef}
        onKeyDown={handleKeyDown}
        onClick={handleBackdropClick}
        className={[
          'backdrop:bg-black/50 backdrop:backdrop-blur-sm',
          'w-full max-w-xl rounded-2xl shadow-2xl border border-black/10 dark:border-white/10',
          'bg-white dark:bg-zinc-900 p-0 overflow-hidden',
          'open:animate-[dialogIn_200ms_ease_both]',
          'm-auto mt-[12vh]',
        ].join(' ')}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-black/8 dark:border-white/8">
          {loading ? (
            <Loader2 className="w-5 h-5 text-muted-foreground animate-spin shrink-0" />
          ) : (
            <SearchIcon className="w-5 h-5 text-muted-foreground shrink-0" />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, posts…"
            className="flex-1 bg-transparent outline-none text-base placeholder:text-muted-foreground"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={closeModal}
            className="text-xs text-muted-foreground border border-black/15 dark:border-white/15 rounded px-1.5 py-0.5 hover:text-foreground transition-colors"
          >
            Esc
          </button>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <ul className="py-2 max-h-80 overflow-y-auto" role="listbox">
            {results.map((r, i) => (
              <li key={r.id} role="option" aria-selected={i === activeIndex}>
                <Link
                  href={`/posts/${r.slug}`}
                  onClick={closeModal}
                  className={[
                    'flex items-start gap-3 px-4 py-3 transition-colors',
                    i === activeIndex
                      ? 'bg-bpl-mint/15 text-bpl-dark-green'
                      : 'hover:bg-black/5 dark:hover:bg-white/5',
                  ].join(' ')}
                >
                  <FileText className="w-4 h-4 mt-0.5 shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{r.meta?.title ?? r.title}</p>
                    {r.meta?.description && (
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{r.meta.description}</p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Empty state */}
        {!loading && query && results.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-muted-foreground">
            No results for <strong>"{query}"</strong>
          </div>
        )}

        {/* Footer — view all */}
        {query.trim() && (
          <div className="border-t border-black/8 dark:border-white/8 px-4 py-2">
            <Link
              href={`/search?q=${encodeURIComponent(query)}`}
              onClick={closeModal}
              className="flex items-center justify-between w-full text-sm text-muted-foreground hover:text-bpl-dark-green dark:hover:text-bpl-mint transition-colors py-1"
            >
              <span>View all results for <strong>"{query}"</strong></span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Hint when empty */}
        {!query && (
          <div className="px-4 py-6 text-center text-xs text-muted-foreground">
            Type to search pages and posts
          </div>
        )}
      </dialog>
    </>
  )
}
