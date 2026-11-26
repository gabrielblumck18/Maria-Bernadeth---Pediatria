'use client'

import { site } from '@/content/site'

const insuranceIcons: Record<string, React.ReactNode> = {
  Particular: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  Unimed: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  ),
}

export default function Insurance() {
  return (
    <section
      id="convenios"
      aria-labelledby="insurance-heading"
      className="py-16 md:py-24 bg-[#FAFAF7]"
    >
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2
          id="insurance-heading"
          className="text-2xl md:text-3xl font-semibold text-[#1A1A18] mb-4 font-fraunces"
        >
          Convênios e atendimento
        </h2>

        <p className="text-[#1A1A18]/70 mb-10 text-base md:text-lg">
          Atendimento humanizado para cada família, com as seguintes modalidades:
        </p>

        <div
          className="flex flex-col sm:flex-row gap-6 justify-center mb-10"
          role="list"
          aria-label="Modalidades de atendimento aceitas"
        >
          {site.insurance.map((plan) => (
            <div
              key={plan}
              role="listitem"
              className="flex flex-col items-center gap-3 bg-white border border-[#5A7A6B]/20 rounded-2xl px-10 py-8 shadow-sm flex-1 max-w-[220px] mx-auto sm:mx-0"
            >
              <span className="text-[#5A7A6B]">{insuranceIcons[plan] ?? insuranceIcons['Particular']}</span>
              <span className="text-[#1A1A18] font-semibold text-lg">{plan}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#1A1A18]/55 max-w-md mx-auto">
          Consulte a cobertura do seu plano ao agendar. As coberturas podem variar conforme o
          contrato.
        </p>
      </div>
    </section>
  )
}
