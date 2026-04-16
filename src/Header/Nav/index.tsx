'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/common/Link'
import { SearchModal } from '../SearchModal'

export const HeaderNav: React.FC<{ data: HeaderType; isDark?: boolean }> = ({ data, isDark }) => {
  const navItems = data?.navItems || []
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = (url?: string | null) => {
    const isActive = url ? pathname === url || (url !== '/' && pathname.startsWith(url)) : false
    return [
      'relative text-sm font-medium transition-colors duration-200 py-1',
      'after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-bpl-mint after:transition-all after:duration-200',
      isActive
        ? 'text-bpl-dark-green dark:text-bpl-mint after:w-full'
        : [
            'after:w-0 hover:after:w-full',
            isDark
              ? 'text-white/90 hover:text-white'
              : 'text-foreground/80 hover:text-foreground',
          ].join(' '),
    ].join(' ')
  }

  return (
    <>
      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
        <ul className="flex items-center gap-1 list-none p-0 m-0">
          {navItems.map(({ link }, i) => {
            const url = link.type === 'custom' ? link.url : undefined
            return (
              <li key={i}>
                <CMSLink
                  {...link}
                  appearance="link"
                  className={linkClass(url)}
                />
              </li>
            )
          })}
        </ul>

        <div className="w-px h-5 bg-black/15 dark:bg-white/20 mx-3" aria-hidden="true" />

        <SearchModal />

        <Link
          href="/contact"
          className={[
            'ml-3 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200',
            isDark
              ? 'bg-bpl-mint text-bpl-dark hover:bg-bpl-mint/90'
              : 'bg-bpl-dark-green text-white hover:bg-bpl-dark-green/90',
          ].join(' ')}
        >
          Get in touch
        </Link>
      </nav>

      {/* Mobile: search + hamburger */}
      <div className="flex md:hidden items-center gap-3">
        <SearchModal />
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className={isDark ? 'text-white' : 'text-foreground'}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-white dark:bg-zinc-900 border-b border-black/10 dark:border-white/10 shadow-xl z-40 animate-[dialogIn_180ms_ease_both]">
          <nav aria-label="Mobile navigation">
            <ul className="container py-4 flex flex-col gap-1 list-none p-0 m-0 px-4">
              {navItems.map(({ link }, i) => {
                const url = link.type === 'custom' ? link.url : undefined
                const isActive = url
                  ? pathname === url || (url !== '/' && pathname.startsWith(url))
                  : false
                return (
                  <li key={i}>
                    <CMSLink
                      {...link}
                      appearance="link"
                      className={[
                        'block py-3 px-4 rounded-lg text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-bpl-mint/15 text-bpl-dark-green'
                          : 'text-foreground/80 hover:bg-black/5',
                      ].join(' ')}
                      onClick={() => setMenuOpen(false)}
                    />
                  </li>
                )
              })}
              <li className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center py-3 px-4 rounded-full bg-bpl-dark-green text-white text-sm font-semibold"
                >
                  Get in touch
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </>
  )
}
