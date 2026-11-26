'use client'

import * as React from 'react'
import { site } from '@/content/site'
import { Icon } from '@/components/ui/Icon'

export function MobileActionBar() {
  return (
    <div
      role="complementary"
      aria-label="Ações rápidas"
      className={[
        'fixed bottom-0 inset-x-0 z-40 md:hidden',
        'flex h-16 items-stretch border-t border-neutral-200 bg-white shadow-[0_-4px_12px_rgb(0,0,0,0.08)]',
        // Safe area inset for iOS notch
        'pb-[env(safe-area-inset-bottom)]',
      ].join(' ')}
    >
      {/* Call button */}
      <a
        href={site.contact.phoneLink}
        aria-label={`Ligar para ${site.contact.phone}`}
        className={[
          'flex flex-1 flex-col items-center justify-center gap-1',
          'text-[var(--color-primary)] bg-white',
          'hover:bg-[var(--color-primary)]/5 active:bg-[var(--color-primary)]/10',
          'transition-colors focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-inset focus-visible:ring-[var(--color-primary)]',
          'border-r border-neutral-200',
        ].join(' ')}
      >
        <Icon name="Phone" size={22} aria-hidden="true" />
        <span className="text-[11px] font-semibold tracking-wide">Ligar agora</span>
      </a>

      {/* WhatsApp button */}
      <a
        href={site.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp para agendar consulta"
        className={[
          'flex flex-1 flex-col items-center justify-center gap-1',
          'text-white bg-[var(--color-accent)]',
          'hover:bg-[#b3742e] active:bg-[#9e6428]',
          'transition-colors focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-inset focus-visible:ring-white',
        ].join(' ')}
      >
        <Icon name="MessageCircle" size={22} aria-hidden="true" />
        <span className="text-[11px] font-semibold tracking-wide">WhatsApp</span>
      </a>
    </div>
  )
}
