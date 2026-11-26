import Image from 'next/image'
import { site } from '@/content/site'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 hero-pattern"
      aria-label="Apresentação"
    >
      {/* Background decorative circles */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -bottom-48 -left-24 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-700/10 blur-3xl" />
      </div>

      <div className="container-site relative z-10 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text block */}
          <div className="text-white space-y-6 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-medium text-brand-100">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
              Pediatria · {site.doctor.crm} · {site.doctor.rqe}
            </div>

            {/* Main heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-balance">
              <span className="text-cream-200">{site.doctor.title}</span>{' '}
              <span className="block">Maria Bernadeth</span>
              <span className="block text-brand-200 text-3xl sm:text-4xl lg:text-5xl mt-1">
                de Sá Freitas
              </span>
            </h1>

            {/* Specialty tag */}
            <p className="text-xl text-brand-100 font-medium">
              Médica Pediatra — Vitória & Vila Velha (ES)
            </p>

            {/* Bio placeholder */}
            <p className="text-brand-100/80 text-lg leading-relaxed max-w-lg text-pretty">
              Cuidado integral e acolhedor para crianças e adolescentes, do nascimento à adolescência.
              Atendimento humanizado com base na medicina baseada em evidências.
            </p>

            {/* Insurance tags */}
            <div className="flex flex-wrap gap-2">
              {site.insurance.map((ins) => (
                <span
                  key={ins}
                  className="px-3 py-1 rounded-full text-sm font-medium bg-white/15 border border-white/25 text-white"
                >
                  {ins}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={site.contact.phoneLink}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-brand-700 font-semibold text-base hover:bg-cream-100 transition-all duration-200 shadow-brand-lg hover:shadow-brand-xl hover:-translate-y-0.5"
              >
                <PhoneIcon className="w-5 h-5 flex-shrink-0" />
                {site.contact.phone}
              </a>
              <a
                href={site.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-green-500 text-white font-semibold text-base hover:bg-green-600 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                WhatsApp
              </a>
            </div>

            {/* Address blurb */}
            <p className="flex items-start gap-2 text-sm text-brand-200/80 mt-2">
              <MapPinIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
              {site.address.full}
            </p>
          </div>

          {/* Photo block */}
          <div className="hidden lg:flex justify-center items-end">
            <div className="relative">
              {/* Photo frame */}
              <div className="relative w-80 xl:w-96 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-brand-600/40 border border-white/10">
                {site.doctor.photo ? (
                  <Image
                    src={site.doctor.photo}
                    alt={site.doctor.photoAlt}
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 1280px) 320px, 384px"
                  />
                ) : (
                  /* Placeholder while photo is not confirmed */
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/60">
                    <UserCircleIcon className="w-32 h-32" />
                    <span className="text-sm text-center px-4">
                      Foto a confirmar
                    </span>
                  </div>
                )}
              </div>
              {/* Floating credential badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-brand-lg px-4 py-3 flex items-center gap-3 border border-stone-100">
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                  <StarIcon className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm font-bold text-stone-900">Professora UVV</div>
                  <div className="text-xs text-stone-500">Preceptora de Residência</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Saiba mais</span>
          <ChevronDownIcon className="w-5 h-5" />
        </div>
      </div>
    </section>
  )
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  )
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  )
}

function UserCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}
