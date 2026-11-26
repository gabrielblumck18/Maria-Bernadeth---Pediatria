'use client'

import { useEffect, useRef, useState } from 'react'

const CONSENT_KEY = 'consent'

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY)
      if (!stored) {
        setVisible(true)
      }
    } catch {
      // localStorage not available (SSR, private mode) — don't show banner
    }
  }, [])

  useEffect(() => {
    if (visible) {
      // Save previously focused element so we can restore after close
      previousFocusRef.current = document.activeElement as HTMLElement
      // Move focus into the dialog
      closeButtonRef.current?.focus()
    }
  }, [visible])

  function handleClose() {
    try {
      localStorage.setItem(CONSENT_KEY, 'accepted')
    } catch {
      // ignore storage errors
    }
    setVisible(false)
    // Restore previous focus
    previousFocusRef.current?.focus()
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    // Trap focus inside the banner while it's open
    if (e.key === 'Escape') {
      handleClose()
    }
  }

  if (!visible) return null

  return (
    <>
      {/* Backdrop overlay for focus trapping visibility */}
      <div
        className="fixed inset-0 z-[9998] pointer-events-none"
        aria-hidden="true"
      />

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="consent-title"
        aria-describedby="consent-desc"
        onKeyDown={handleKeyDown}
        className="fixed bottom-0 left-0 right-0 z-[9999] p-4 md:p-6"
      >
        <div className="max-w-2xl mx-auto bg-[#1A1A18] text-white rounded-2xl shadow-2xl px-5 py-4 md:px-7 md:py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Cookie icon */}
          <span className="shrink-0 mt-0.5 sm:mt-0" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-[#C8853A]"
              aria-hidden="true"
            >
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
              <path d="M8.5 8.5v.01" />
              <path d="M16 15.5v.01" />
              <path d="M12 12v.01" />
            </svg>
          </span>

          {/* Text */}
          <div className="flex-1">
            <p id="consent-title" className="sr-only">
              Aviso de cookies
            </p>
            <p id="consent-desc" className="text-sm text-white/85 leading-snug">
              Este site pode utilizar cookies técnicos necessários para funcionamento. Ao continuar
              navegando, você concorda.{' '}
              <span className="text-white/50 text-xs">(LGPD — Lei nº 13.709/2018)</span>
            </p>
          </div>

          {/* Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            className="shrink-0 bg-[#5A7A6B] hover:bg-[#4a6a5b] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Entender e fechar
          </button>
        </div>
      </div>
    </>
  )
}
