'use client'

import { useState } from 'react'
import { site } from '@/content/site'

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  function toggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  if (!site.faq || site.faq.length === 0) return null

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 md:py-24 bg-[#FAFAF7]"
    >
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h2
            id="faq-heading"
            className="text-2xl md:text-3xl font-semibold text-[#1A1A18] mb-3 font-fraunces"
          >
            Perguntas frequentes
          </h2>
          <p className="text-[#1A1A18]/65 text-base">
            Tire suas dúvidas sobre o atendimento pediátrico.
          </p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-[#5A7A6B]/15 border border-[#5A7A6B]/15 rounded-2xl overflow-hidden bg-white shadow-sm">
          {site.faq.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-btn-${index}`

            return (
              <div key={index}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-[#1A1A18] font-medium hover:bg-[#5A7A6B]/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5A7A6B] focus-visible:outline-offset-[-2px]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={[
                        'w-5 h-5 text-[#5A7A6B] shrink-0 transition-transform duration-200',
                        'motion-reduce:transition-none',
                        isOpen ? 'rotate-180' : 'rotate-0',
                      ].join(' ')}
                    />
                  </button>
                </h3>

                {/* Panel with CSS grid trick for smooth animation */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={[
                    'grid transition-all duration-200 motion-reduce:transition-none',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  ].join(' ')}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 pt-1 text-[#1A1A18]/75 text-sm leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Medical disclaimer */}
        <p className="mt-8 text-center text-xs text-[#1A1A18]/50 max-w-sm mx-auto">
          As informações acima são de caráter educativo e não substituem consulta médica.
        </p>
      </div>
    </section>
  )
}
