import * as React from 'react'
import Link from 'next/link'
import { site } from '@/content/site'
import { Icon } from '@/components/ui/Icon'
import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer
      role="contentinfo"
      aria-label="Rodapé"
      className="bg-[var(--color-text)] text-white/80"
    >
      <Container as="div" className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Identity */}
          <div>
            <p className="font-serif font-semibold text-white text-lg leading-snug">
              {site.doctor.title} {site.doctor.name}
            </p>
            <p className="mt-1 text-sm text-white/60">
              {site.doctor.crm} &middot; {site.doctor.rqe}
            </p>
            <p className="mt-1 text-sm text-white/60">{site.doctor.specialty}</p>
          </div>

          {/* Contact & Address */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Contato
            </h2>
            <a
              href={site.contact.phoneLink}
              className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
              aria-label={`Ligar para ${site.contact.phone}`}
            >
              <Icon name="Phone" size={15} className="text-[var(--color-accent)]" />
              {site.contact.phone}
            </a>
            <address className="not-italic flex items-start gap-2 text-sm text-white/70 leading-relaxed">
              <Icon
                name="MapPin"
                size={15}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
              />
              <span>{site.address.full}</span>
            </address>
          </div>

          {/* Legal & nav */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Informações
            </h2>
            <nav aria-label="Links do rodapé" className="space-y-2">
              <Link
                href="/privacy"
                className="block text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
              >
                Política de Privacidade
              </Link>
            </nav>
            <p className="text-sm text-white/60">{site.legal.cfmNotice}</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
          <p className="text-xs leading-relaxed text-white/50">
            <strong className="font-semibold text-white/70">Aviso legal: </strong>
            {site.legal.disclaimer}
          </p>
          <p className="mt-2 text-xs text-white/50">
            <strong className="font-semibold text-white/70">Urgência/emergência: </strong>
            Em caso de urgência médica ligue imediatamente para o{' '}
            <a
              href="tel:192"
              className="font-bold text-[var(--color-accent)] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] rounded"
              aria-label="SAMU 192 — emergência"
            >
              SAMU 192
            </a>
            .
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            &copy; {site.legal.year} {site.doctor.title} {site.doctor.name}. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/30">
            Site de caráter informativo conforme normas do CFM.
          </p>
        </div>
      </Container>
    </footer>
  )
}
