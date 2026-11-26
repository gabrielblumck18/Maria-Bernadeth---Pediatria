import { site } from '@/content/site'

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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function MapPinIcon({ className }: { className?: string }) {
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

export default function Contact() {
  const hasWhatsApp =
    site.contact.whatsappLink && !site.contact.whatsappLink.includes('CONFIRMAR')

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 relative overflow-hidden bg-[#5A7A6B]"
    >
      {/* Subtle organic background pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #FAFAF7 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, #C8853A 0%, transparent 40%)`,
        }}
      />

      <div className="relative container mx-auto px-4 max-w-2xl text-center">
        <h2
          id="contact-heading"
          className="text-2xl md:text-3xl font-semibold text-white mb-4 font-fraunces"
        >
          Agende a consulta do seu filho
        </h2>
        <p className="text-white/80 text-base md:text-lg mb-10 max-w-md mx-auto">
          Entre em contato para verificar disponibilidade de horários. Estamos prontos para
          atender sua família.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href={site.contact.phoneLink}
            className="inline-flex items-center justify-center gap-2.5 bg-white text-[#5A7A6B] font-semibold px-8 py-4 rounded-xl text-base shadow-md hover:bg-[#FAFAF7] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label={`Ligar para ${site.contact.phone}`}
          >
            <PhoneIcon className="w-5 h-5" />
            Ligar agora
          </a>

          {hasWhatsApp ? (
            <a
              href={`${site.contact.whatsappLink}?text=${encodeURIComponent(site.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-xl text-base shadow-md hover:bg-[#1db954] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Enviar mensagem via WhatsApp (abre em nova aba)"
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp
            </a>
          ) : (
            <span
              className="inline-flex items-center justify-center gap-2.5 bg-[#25D366]/50 text-white/80 font-semibold px-8 py-4 rounded-xl text-base cursor-not-allowed"
              aria-label="WhatsApp a confirmar"
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp (a confirmar)
            </span>
          )}
        </div>

        {/* Address recap */}
        <div className="border-t border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/75 text-sm">
          <span className="flex items-center gap-2">
            <MapPinIcon className="w-4 h-4 shrink-0" />
            <span>
              {site.address.street} — {site.address.complement},{' '}
              {site.address.neighborhood}, {site.address.city}-{site.address.state}
            </span>
          </span>
          <span className="hidden sm:block text-white/30">|</span>
          <a
            href={site.contact.phoneLink}
            className="flex items-center gap-2 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
          >
            <PhoneIcon className="w-4 h-4 shrink-0" />
            {site.contact.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
