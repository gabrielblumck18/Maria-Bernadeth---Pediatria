'use client'

import Link from 'next/link'
import { site } from '@/content/site'

const IS_DEV = process.env.NODE_ENV === 'development'

// ----------------------------------------------------------------
// WhatsApp icon
// ----------------------------------------------------------------
function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5 shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.657 1.438 5.168L2 22l4.978-1.419A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182a8.182 8.182 0 1 1 0-16.364 8.182 8.182 0 0 1 0 16.364z"
      />
    </svg>
  )
}

// ----------------------------------------------------------------
// Phone icon
// ----------------------------------------------------------------
function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 shrink-0"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.87-1.87a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

// ----------------------------------------------------------------
// Detail row in the info card
// ----------------------------------------------------------------
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-0.5 py-3 border-b border-[#5A7A6B]/10 last:border-0">
      <dt className="text-sm font-semibold text-[#5A5A56] min-w-[6rem]">{label}</dt>
      <dd className="text-sm text-[#1A1A18] font-medium">{value}</dd>
    </div>
  )
}

// ----------------------------------------------------------------
// Bio content block — handles "A CONFIRMAR" state
// ----------------------------------------------------------------
function BioContent() {
  const isPlaceholder = site.doctor.bio.includes('A CONFIRMAR')

  if (isPlaceholder) {
    return (
      <>
        {/* Always show a graceful teaser in production */}
        <p className="text-[#5A5A56] text-base leading-relaxed italic">
          Texto de apresentação da médica em breve.
        </p>

        {/* Dev-only dashed warning box */}
        {IS_DEV && (
          <div
            role="note"
            aria-label="Conteúdo pendente — apenas visível em desenvolvimento"
            className="border-2 border-dashed border-amber-400 p-4 rounded-lg mt-4 bg-amber-50"
          >
            <p className="text-amber-800 text-sm font-semibold mb-1">
              ⚠️ Conteúdo pendente (visível só em dev)
            </p>
            <p className="text-amber-700 text-sm">
              <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">site.doctor.bio</code>{' '}
              está marcado como{' '}
              <span className="font-semibold">A CONFIRMAR</span>. Adicione o texto de apresentação
              da médica em{' '}
              <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">
                src/content/site.ts
              </code>
              .
            </p>
          </div>
        )}
      </>
    )
  }

  return (
    <p className="text-[#5A5A56] text-base leading-relaxed">
      {site.doctor.bio}
    </p>
  )
}

// ----------------------------------------------------------------
// About section
// ----------------------------------------------------------------
export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="bg-white py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-12 text-center md:text-left">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-[#5A7A6B]/10 text-[#5A7A6B] text-xs font-semibold uppercase tracking-widest">
            Conheça a médica
          </span>
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A18]"
          >
            Sobre a Dra. Maria Bernadeth
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-start">

          {/* ---- Left: bio ---- */}
          <div className="space-y-6">
            <BioContent />

            {/* Professional data card */}
            <dl
              className="rounded-2xl bg-[#FAFAF7] border border-[#5A7A6B]/10 px-6 py-2 mt-6"
              aria-label="Dados profissionais"
            >
              <InfoRow label="Nome" value={site.doctor.name} />
              <InfoRow label="Especialidade" value={site.doctor.specialty} />
              <InfoRow label="CRM" value={site.doctor.crm} />
              <InfoRow label="RQE" value={site.doctor.rqe} />
              <InfoRow label="Convênios" value={site.insurance.join(' · ')} />
              <InfoRow
                label="Atendimento"
                value={`${site.coverage.cities.join(' e ')}, ${site.coverage.state}`}
              />
            </dl>
          </div>

          {/* ---- Right: CTA card ---- */}
          <div className="rounded-3xl bg-[#5A7A6B]/5 border border-[#5A7A6B]/15 p-8 flex flex-col gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1A1A18] mb-2">
                Agende uma consulta
              </h3>
              <p className="text-[#5A5A56] text-sm leading-relaxed">
                Entre em contato pelo telefone ou WhatsApp para verificar disponibilidade de horários.
              </p>
            </div>

            {/* Address */}
            <address className="not-italic space-y-1">
              <p className="text-xs font-semibold text-[#5A5A56] uppercase tracking-wide mb-1">
                Endereço
              </p>
              <p className="text-sm text-[#1A1A18]">{site.address.full}</p>
              <a
                href={site.address.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs text-[#5A7A6B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A7A6B] rounded"
                aria-label="Ver no Google Maps"
              >
                Ver no Google Maps →
              </a>
            </address>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={site.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enviar mensagem via WhatsApp"
                className="
                  flex-1 inline-flex items-center justify-center gap-2
                  px-6 py-3.5 rounded-xl
                  bg-[#5A7A6B] text-white font-semibold text-sm
                  hover:bg-[#4a6a5b] active:bg-[#3a5a4b]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A7A6B] focus-visible:ring-offset-2
                  transition-all duration-200
                "
              >
                <WhatsAppIcon />
                WhatsApp
              </a>

              <a
                href={site.contact.phoneLink}
                aria-label={`Ligar: ${site.contact.phone}`}
                className="
                  flex-1 inline-flex items-center justify-center gap-2
                  px-6 py-3.5 rounded-xl
                  bg-transparent text-[#5A7A6B] font-semibold text-sm
                  border-2 border-[#5A7A6B]
                  hover:bg-[#5A7A6B] hover:text-white active:bg-[#4a6a5b]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A7A6B] focus-visible:ring-offset-2
                  transition-all duration-200
                "
              >
                <PhoneIcon />
                {site.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
