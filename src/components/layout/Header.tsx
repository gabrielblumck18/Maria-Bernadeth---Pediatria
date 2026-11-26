'use client'

import * as React from 'react'
import Link from 'next/link'
import { site } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Credenciais', href: '#credenciais' },
  { label: 'Consulta', href: '#consulta' },
  { label: 'Convênios', href: '#convenios' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const mobileMenuRef = React.useRef<HTMLDivElement>(null)
  const hamburgerRef = React.useRef<HTMLButtonElement>(null)

  // Scroll-aware background
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape
  React.useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  // Trap focus inside mobile menu
  React.useEffect(() => {
    if (!mobileOpen) return
    const el = mobileMenuRef.current
    if (!el) return
    const focusable = el.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    el.addEventListener('keydown', trap)
    first?.focus()
    return () => el.removeEventListener('keydown', trap)
  }, [mobileOpen])

  const handleNavClick = () => setMobileOpen(false)

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className={cn(
          'skip-link',
          'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]',
          'focus:rounded-lg focus:bg-[var(--color-accent)] focus:px-4 focus:py-2',
          'focus:text-white focus:font-medium focus:shadow-lg'
        )}
      >
        Ir para o conteúdo principal
      </a>

      <header
        role="banner"
        aria-label="Cabeçalho"
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-neutral-100'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Identity */}
          <Link
            href="/"
            className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 rounded-md"
            aria-label={`Início — ${site.doctor.title} ${site.doctor.name}`}
          >
            <span
              className={cn(
                'font-serif font-semibold leading-tight transition-colors',
                scrolled ? 'text-[var(--color-text)]' : 'text-[var(--color-text)]',
                'text-base sm:text-lg group-hover:text-[var(--color-primary)]'
              )}
            >
              {site.doctor.title} {site.doctor.name}
            </span>
            <span className="text-xs text-[var(--color-text-muted)] font-normal">
              {site.doctor.crm} &middot; {site.doctor.rqe} &middot; {site.doctor.specialty}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-1'
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-2">
            <Button
              href={site.contact.whatsappLink}
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              aria-label="Agendar consulta via WhatsApp"
            >
              Agendar consulta
            </Button>

            {/* Hamburger (mobile) */}
            <button
              ref={hamburgerRef}
              type="button"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
              className={cn(
                'lg:hidden rounded-lg p-2 transition-colors',
                'text-[var(--color-text)] hover:bg-[var(--color-primary)]/10',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]'
              )}
            >
              <Icon name={mobileOpen ? 'X' : 'Menu'} size={22} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            ref={mobileMenuRef}
            role="dialog"
            aria-label="Menu de navegação"
            aria-modal="true"
            className="lg:hidden border-t border-neutral-100 bg-white/95 backdrop-blur-md"
          >
            <nav
              aria-label="Navegação mobile"
              className="mx-auto max-w-6xl divide-y divide-neutral-50 px-4 py-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className={cn(
                    'flex items-center py-3 text-base font-medium transition-colors',
                    'text-[var(--color-text)] hover:text-[var(--color-primary)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-lg'
                  )}
                >
                  {link.label}
                </a>
              ))}
              <div className="py-3">
                <Button
                  href={site.contact.whatsappLink}
                  variant="primary"
                  size="md"
                  className="w-full"
                  aria-label="Agendar consulta via WhatsApp"
                >
                  Agendar consulta
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
