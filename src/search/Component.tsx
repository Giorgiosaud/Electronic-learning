'use client'
import React, { useState, useEffect, useRef } from 'react'
import { useDebounce } from '@/utilities/useDebounce'
import { useRouter, useSearchParams } from 'next/navigation'

export const Search: React.FC<{ className?: string }> = ({ className }) => {
  const searchParams = useSearchParams()
  const [value, setValue] = useState(searchParams.get('q') ?? '')
  const router = useRouter()
  const debouncedValue = useDebounce(value, 350)
  const isFirstRender = useRef(true)

  // Sync initial query from URL
  useEffect(() => {
    const q = searchParams.get('q') ?? ''
    setValue(q)
  }, [searchParams])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    router.push(`/search${debouncedValue ? `?q=${encodeURIComponent(debouncedValue)}` : ''}`, {
      scroll: false,
    })
  }, [debouncedValue, router])

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="search" className="sr-only">Search</label>
      <input
        id="search"
        type="search"
        value={value}
        autoComplete="off"
        autoFocus
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search posts, pages…"
        className={
          className ??
          'w-full border border-input rounded-lg px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-bpl-mint/50 transition-all'
        }
      />
      <button type="submit" className="sr-only">Search</button>
    </form>
  )
}
