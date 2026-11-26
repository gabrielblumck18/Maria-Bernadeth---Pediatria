'use client'

import { useState } from 'react'
import { site } from '@/content/site'

function MapPin({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.29 6.29l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function GoogleMapsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  )
}

function WazeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.54 6.63C19.84 4.03 17.6 2 14.86 2c-1.44 0-2.75.5-3.78 1.32C10.05 2.5 8.74 2 7.3 2 4.49 2 2.2 4.1 1.6 6.82c-.06.26-.09.53-.09.81 0 2.03 1.09 3.81 2.72 4.8L5.5 20h13l1.27-7.57c1.63-.99 2.72-2.77 2.72-4.8 0-.34-.04-.67-.1-1h-.01c.08.33.12.66.12 1z" />
    </svg>
  )
}

export default function Location() {
  const [mapLoaded, setMapLoaded] = useState(false)
  const hasEmbed = site.address.mapsEmbed !== 'A_CONFIRMAR'

  return (
    <section
      id="localizacao"
      aria-labelledby="location-heading"
      className="py-16 md:py-24 bg-white"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2
            id="location-heading"
            className="text-2xl md:text-3xl font-semibold text-[#1A1A18] mb-3 font-fraunces"
          >
            Localização e contato
          </h2>
          <p className="text-[#1A1A18]/65 text-base md:text-lg">
            Estamos localizados no coração de Praia do Canto, em Vitória-ES.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info column */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#5A7A6B] mt-1 shrink-0" />
              <div>
                <p className="font-medium text-[#1A1A18]">Endereço</p>
                <address className="not-italic text-[#1A1A18]/70 text-sm leading-relaxed mt-0.5">
                  {site.address.street} — {site.address.complement}
                  <br />
                  {site.address.neighborhood}, {site.address.city}-{site.address.state}
                  <br />
                  CEP {site.address.zip}
                </address>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <PhoneIcon className="w-5 h-5 text-[#5A7A6B] mt-1 shrink-0" />
              <div>
                <p className="font-medium text-[#1A1A18]">Telefone</p>
                <a
                  href={site.contact.phoneLink}
                  className="text-[#5A7A6B] hover:text-[#4a6a5b] underline underline-offset-2 text-sm mt-0.5 inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A7A6B]"
                >
                  {site.contact.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3">
              <ClockIcon className="w-5 h-5 text-[#5A7A6B] mt-1 shrink-0" />
              <div>
                <p className="font-medium text-[#1A1A18]">Horário de atendimento</p>
                <p className="text-sm mt-0.5">
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 rounded px-2 py-0.5 text-xs font-medium">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    A CONFIRMAR
                  </span>
                </p>
              </div>
            </div>

            {/* Nav buttons */}
            <div className="flex flex-wrap gap-3 mt-2">
              <a
                href={site.address.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5A7A6B] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#4a6a5b] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A7A6B]"
                aria-label="Abrir rota no Google Maps (abre em nova aba)"
              >
                <GoogleMapsIcon className="w-4 h-4" />
                Como chegar
              </a>
              <a
                href={site.address.wazeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#33CCFF] text-[#1A1A18] px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#28b8e8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33CCFF]"
                aria-label="Abrir rota no Waze (abre em nova aba)"
              >
                <WazeIcon className="w-4 h-4" />
                Waze
              </a>
            </div>
          </div>

          {/* Map column */}
          <div className="rounded-2xl overflow-hidden border border-[#5A7A6B]/15 aspect-video bg-[#FAFAF7] relative">
            {!hasEmbed ? (
              /* No embed configured: show static visual link */
              <a
                href={site.address.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center h-full gap-4 p-6 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A7A6B]"
                aria-label="Ver no Google Maps (abre em nova aba)"
              >
                <div className="w-16 h-16 rounded-full bg-[#5A7A6B]/10 flex items-center justify-center group-hover:bg-[#5A7A6B]/20 transition-colors">
                  <MapPin className="w-8 h-8 text-[#5A7A6B]" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-[#1A1A18]">Ver no Google Maps</p>
                  <p className="text-xs text-[#1A1A18]/55 mt-1">
                    Av. Nossa Senhora da Penha, 570 — Sala 804
                  </p>
                </div>
              </a>
            ) : mapLoaded ? (
              <iframe
                src={site.address.mapsEmbed}
                title="Mapa com localização do consultório da Dra. Maria Bernadeth"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              /* Facade: placeholder before loading heavy iframe */
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="flex flex-col items-center justify-center h-full w-full gap-4 p-6 group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A7A6B]"
                aria-label="Clique para carregar o mapa interativo do Google Maps"
              >
                <div className="w-16 h-16 rounded-full bg-[#5A7A6B]/10 flex items-center justify-center group-hover:bg-[#5A7A6B]/20 transition-colors">
                  <MapPin className="w-8 h-8 text-[#5A7A6B]" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-[#1A1A18]">Clique para ver o mapa</p>
                  <p className="text-xs text-[#1A1A18]/55 mt-1">
                    Av. Nossa Senhora da Penha, 570 — Sala 804, Praia do Canto
                  </p>
                </div>
                <span className="text-xs text-[#5A7A6B] border border-[#5A7A6B]/30 rounded px-2.5 py-1 group-hover:bg-[#5A7A6B]/5 transition-colors">
                  Carregar mapa interativo
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
