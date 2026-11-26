// Seção informativa genérica sobre pediatria — sem inventar serviços específicos

// ----------------------------------------------------------------
// Icons
// ----------------------------------------------------------------
function HeartIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function ActivityIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function BookOpenIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

// ----------------------------------------------------------------
// Card data
// ----------------------------------------------------------------
interface ConsultationCard {
  icon: React.ReactNode
  title: string
  body: string
}

const cards: ConsultationCard[] = [
  {
    icon: <HeartIcon />,
    title: 'Puericultura',
    body: 'A puericultura é o acompanhamento regular do crescimento e desenvolvimento saudável da criança, desde o nascimento até a adolescência. As consultas periódicas permitem identificar e orientar aspectos nutricionais, comportamentais e preventivos.',
  },
  {
    icon: <ActivityIcon />,
    title: 'Acompanhamento do desenvolvimento',
    body: 'Durante a consulta pediátrica, o médico avalia marcos do desenvolvimento neuropsicomotor, como linguagem, coordenação motora e interação social, orientando a família sobre cada fase do crescimento.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Calendário vacinal',
    body: 'A vacinação é uma das estratégias mais eficazes de prevenção de doenças. O pediatra orienta as famílias sobre o calendário recomendado pelo Ministério da Saúde e pela Sociedade Brasileira de Pediatria (SBP).',
  },
  {
    icon: <BookOpenIcon />,
    title: 'Orientação familiar',
    body: 'O pediatra também apoia os responsáveis com orientações sobre amamentação, introdução alimentar, sono, higiene e segurança doméstica — promovendo a saúde integral da criança.',
  },
]

// ----------------------------------------------------------------
// Info card
// ----------------------------------------------------------------
function InfoCard({ icon, title, body }: ConsultationCard) {
  return (
    <article
      aria-label={`Informação: ${title}`}
      className="flex flex-col gap-4 p-6 rounded-3xl bg-white border border-[#5A7A6B]/10 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
    >
      <div
        className="inline-flex items-center justify-center w-13 h-13 w-14 h-14 rounded-2xl bg-[#5A7A6B]/10 text-[#5A7A6B]"
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="font-display text-lg font-semibold text-[#1A1A18]">{title}</h3>
      <p className="text-[#5A5A56] text-sm leading-relaxed">{body}</p>
    </article>
  )
}

// ----------------------------------------------------------------
// Consultation section
// ----------------------------------------------------------------
export function Consultation() {
  return (
    <section
      id="consulta"
      aria-labelledby="consultation-heading"
      className="bg-white py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-[#5A7A6B]/10 text-[#5A7A6B] text-xs font-semibold uppercase tracking-widest">
            Informativo
          </span>
          <h2
            id="consultation-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A18]"
          >
            Como é a consulta pediátrica
          </h2>
          <p className="mt-4 text-[#5A5A56] max-w-2xl mx-auto text-base leading-relaxed">
            A consulta pediátrica é um espaço de cuidado, escuta e orientação para crianças,
            adolescentes e suas famílias. Conheça os principais aspectos de um atendimento pediátrico.
          </p>
        </div>

        {/* Emergency alert */}
        <div
          role="alert"
          aria-live="polite"
          className="mb-10 flex items-start gap-3 rounded-2xl border-2 border-red-200 bg-red-50 px-6 py-4"
        >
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
            className="w-5 h-5 mt-0.5 shrink-0 text-red-600"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="text-red-800 text-sm leading-relaxed">
            <strong>Atenção:</strong> Em caso de urgência ou emergência, procure
            pronto-atendimento ou ligue imediatamente para o{' '}
            <strong>SAMU: 192</strong>.
          </p>
        </div>

        {/* Info cards grid */}
        <div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Aspectos da consulta pediátrica"
        >
          {cards.map((card) => (
            <div key={card.title} role="listitem">
              <InfoCard {...card} />
            </div>
          ))}
        </div>

        {/* Disclaimer footnote */}
        <p className="mt-8 text-center text-xs text-[#5A5A56]">
          * As informações acima têm caráter educativo e genérico.
          Consulte a Dra. Maria Bernadeth para informações específicas sobre sua prática clínica.
        </p>
      </div>
    </section>
  )
}

export default Consultation
