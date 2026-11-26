'use client'

import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/content/site'

// ----------------------------------------------------------------
// Organic blob SVG — decorative background shape
// ----------------------------------------------------------------
function BlobDecoration() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 600"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -top-24 -right-32 w-[520px] h-[520px] opacity-25 pointer-events-none select-none"
    >
      <path
        fill="#5A7A6B"
        d="M430,290Q410,330,385,365Q360,400,315,420Q270,440,225,425Q180,410,148,378Q116,346,105,305Q94,264,108,224Q122,184,152,154Q182,124,222,105Q262,86,308,90Q354,94,391,120Q428,146,445,188Q462,230,430,290Z"
      />
    </svg>
  )
}

// ----------------------------------------------------------------
// Badge — CRM / RQE / institutional badges
// ----------------------------------------------------------------
function Badge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A7A6B]/10 text-[#5A7A6B] text-xs font-medium border border-[#5A7A6B]/20">
      {label}
    </span>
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
// Doctor photo area — real photo or elegant sage-gradient placeholder
// ----------------------------------------------------------------
function DoctorPhoto() {
  if (site.doctor.photo) {
    return (
      <div className="relative w-full max-w-sm mx-auto aspect-[3/4] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(90,122,107,0.25)]">
        <Image
          src={site.doctor.photo}
          alt={site.doctor.photoAlt}
          fill
          priority
          sizes="(max-width: 768px) 90vw, 400px"
          className="object-cover object-top"
        />
      </div>
    )
  }

  // Elegant placeholder when photo is null
  return (
    <div
      className="relative w-full max-w-sm mx-auto aspect-[3/4] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(90,122,107,0.25)]"
      aria-label="Foto da médica — a ser adicionada"
      role="img"
    >
      {/* Layered organic gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#5A7A6B]/30 via-[#5A7A6B]/60 to-[#3d5c50]/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2d4438]/60 via-transparent to-transparent" />
      {/* Abstract silhouette shape */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 opacity-30"
        viewBox="0 0 200 240"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="100" cy="70" rx="45" ry="50" />
        <path d="M20,240 Q100,160 180,240Z" />
      </svg>
      {/* Label */}
      <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-1">
        <span className="text-white/70 text-xs font-medium tracking-wide uppercase">
          Foto a ser adicionada
        </span>
      </div>
    </div>
  )
}

// ----------------------------------------------------------------
// Hero section
// ----------------------------------------------------------------
export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Apresentação"
      className="relative overflow-hidden bg-[#FAFAF7] pt-24 pb-16 md:pt-32 md:pb-24"
    >
      {/* Decorative blob */}
      <BlobDecoration />

      {/* Dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%235A7A6B' fill-opacity='0.06'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/*
          Two-column layout on desktop, single column on mobile
          Text block first on mobile (screen reader priority), photo second.
          On desktop: text left, photo right.
        */}
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:gap-16">

          {/* ---- Text column ---- */}
          <div
            className="flex-1 text-center md:text-left animate-slide-up motion-reduce:animate-none"
            style={{ animationFillMode: 'both' }}
          >
            {/* Professional badge */}
            <p className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[#5A7A6B]/10 text-[#5A7A6B] text-sm font-semibold tracking-wide border border-[#5A7A6B]/20">
              {site.doctor.specialty} · {site.doctor.crm}
            </p>

            {/* H1 — SEO keyword-rich */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-[#1A1A18] leading-tight mb-5">
              Pediatra em{' '}
              <span className="text-[#5A7A6B]">Vitória</span>{' '}
              e{' '}
              <span className="text-[#5A7A6B]">Vila Velha</span>
              {', ES'}
            </h1>

            {/* Subtitle — welcoming, no superlatives */}
            <p className="text-lg sm:text-xl text-[#5A5A56] max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed">
              Atendimento pediátrico com escuta atenta e cuidado integral para
              crianças e adolescentes. Convênios: Particular e Unimed.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
              <a
                href={site.contact.phoneLink}
                aria-label={`Ligar para a Dra. Maria Bernadeth: ${site.contact.phone}`}
                className="
                  inline-flex items-center justify-center gap-2
                  px-7 py-4 rounded-xl
                  bg-[#C8853A] text-white font-semibold text-base
                  hover:bg-[#b3742e] active:bg-[#9e6428]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8853A] focus-visible:ring-offset-2
                  transition-all duration-200
                  shadow-[0_4px_20px_rgba(200,133,58,0.35)]
                "
              >
                <PhoneIcon />
                Ligar agora
              </a>

              <a
                href={site.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enviar mensagem via WhatsApp para agendar consulta"
                className="
                  inline-flex items-center justify-center gap-2
                  px-7 py-4 rounded-xl
                  bg-transparent text-[#5A7A6B] font-semibold text-base
                  border-2 border-[#5A7A6B]
                  hover:bg-[#5A7A6B] hover:text-white active:bg-[#4a6a5b]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A7A6B] focus-visible:ring-offset-2
                  transition-all duration-200
                "
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>

            {/* Credential badges */}
            <div
              className="flex flex-wrap gap-2 justify-center md:justify-start"
              aria-label="Credenciais profissionais"
            >
              <Badge label={site.doctor.crm} />
              <Badge label={site.doctor.rqe} />
              <Badge label="UVV — Professora" />
              <Badge label="SESP — Diretoria" />
            </div>
          </div>

          {/* ---- Photo column ---- */}
          <div
            className="flex-shrink-0 w-full md:w-auto md:max-w-xs lg:max-w-sm animate-fade-in motion-reduce:animate-none"
            style={{ animationFillMode: 'both', animationDelay: '0.15s' }}
          >
            <DoctorPhoto />

            {/* Doctor name below photo */}
            <div className="mt-4 text-center">
              <p className="font-display text-[#1A1A18] font-semibold text-lg">
                {site.doctor.title} {site.doctor.name}
              </p>
              <p className="text-[#5A5A56] text-sm mt-0.5">
                {site.doctor.specialty} · {site.doctor.crm} · {site.doctor.rqe}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
