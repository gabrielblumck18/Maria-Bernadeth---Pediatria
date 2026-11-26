import { site } from '@/content/site'

// ----------------------------------------------------------------
// Icon map — institutional credential icons
// ----------------------------------------------------------------
function UniversityIcon() {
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
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

function ClinicIcon() {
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
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function SocietyIcon() {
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
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

type IconKey = typeof site.credentials[number]['icon']

const iconMap: Record<IconKey, React.ReactNode> = {
  university: <UniversityIcon />,
  clinic: <ClinicIcon />,
  society: <SocietyIcon />,
}

// ----------------------------------------------------------------
// Credential card
// ----------------------------------------------------------------
interface CredentialCardProps {
  icon: IconKey
  title: string
  description: string
  index: number
}

function CredentialCard({ icon, title, description, index }: CredentialCardProps) {
  return (
    <article
      aria-label={`Credencial: ${title}`}
      className="
        group relative flex flex-col gap-5 p-7
        rounded-3xl bg-white
        border border-[#5A7A6B]/10
        shadow-[0_2px_8px_rgba(0,0,0,0.06)]
        hover:shadow-[0_12px_30px_rgba(90,122,107,0.15)]
        hover:-translate-y-1
        transition-all duration-300
        focus-within:ring-2 focus-within:ring-[#5A7A6B] focus-within:ring-offset-2
      "
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Icon bubble */}
      <div
        className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#5A7A6B]/10 text-[#5A7A6B]"
        aria-hidden="true"
      >
        {iconMap[icon]}
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold text-[#1A1A18] leading-snug mb-2">
          {title}
        </h3>
        <p className="text-[#5A5A56] text-sm leading-relaxed">{description}</p>
      </div>

      {/* Subtle accent line on hover */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-7 right-7 h-0.5 rounded-full bg-[#5A7A6B] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
      />
    </article>
  )
}

// ----------------------------------------------------------------
// Credentials section
// ----------------------------------------------------------------
export function Credentials() {
  return (
    <section
      id="formacao"
      aria-labelledby="credentials-heading"
      className="bg-[#FAFAF7] py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-[#5A7A6B]/10 text-[#5A7A6B] text-xs font-semibold uppercase tracking-widest">
            Trajetória profissional
          </span>
          <h2
            id="credentials-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A18]"
          >
            Formação e atuação
          </h2>
          <p className="mt-4 text-[#5A5A56] max-w-xl mx-auto text-base leading-relaxed">
            Comprometida com o ensino, a pesquisa e a prática clínica pediátrica no Espírito Santo.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Credenciais institucionais"
        >
          {site.credentials.map((credential, index) => (
            <div key={credential.title} role="listitem">
              <CredentialCard
                icon={credential.icon}
                title={credential.title}
                description={credential.description}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Credentials
