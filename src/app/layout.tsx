import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import { site } from '@/content/site'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileActionBar } from '@/components/layout/MobileActionBar'
import ConsentBanner from '@/components/sections/ConsentBanner'
import '@/app/globals.css'

// ─── Fonts ───────────────────────────────────────────────────────────────────

const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  display: 'swap',
  variable: '--font-fraunces',
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// ─── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL(site.meta.siteUrl),
  title: {
    default: site.meta.title,
    template: `%s | Dra. Maria Bernadeth — Pediatra`,
  },
  description: site.meta.description,
  keywords: [
    'pediatra vitória',
    'pediatra vila velha',
    'pediatra praia do canto',
    'pediatria es',
    'pediatra',
    'pediatria',
    'Espírito Santo',
    'consulta pediátrica',
    'puericultura',
    'médica pediatra',
    'Unimed',
    'CRM-ES 1097',
  ],
  authors: [{ name: 'Dra. Maria Bernadeth de Sá Freitas', url: site.meta.siteUrl }],
  creator: 'Dra. Maria Bernadeth de Sá Freitas',
  publisher: 'Dra. Maria Bernadeth de Sá Freitas',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: site.meta.siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.meta.siteUrl,
    siteName: 'Dra. Maria Bernadeth | Pediatra',
    title: site.meta.title,
    description: site.meta.description,
    images: [
      {
        url: site.meta.ogImage,
        width: 1200,
        height: 630,
        alt: 'Dra. Maria Bernadeth de Sá Freitas — Pediatra em Vitória-ES',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.meta.title,
    description: site.meta.description,
    creator: site.meta.twitterHandle,
    images: [site.meta.ogImage],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#3d8369' },
    { media: '(prefers-color-scheme: dark)', color: '#1b392f' },
  ],
}

// ─── JSON-LD Structured Data ──────────────────────────────────────────────────

function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Physician',
        '@id': `${site.meta.siteUrl}/#physician`,
        name: `${site.doctor.title} ${site.doctor.name}`,
        description: site.meta.description,
        url: site.meta.siteUrl,
        telephone: '+552732274804',
        medicalSpecialty: 'Pediatrics',
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'medicalSpecialty',
            name: `CRM-ES 1097 | RQE 9396 — ${site.doctor.specialty}`,
          },
        ],
        worksFor: {
          '@id': `${site.meta.siteUrl}/#medicalBusiness`,
        },
        sameAs: [site.profiles.doctoralia, site.profiles.escavador],
      },
      {
        '@type': 'MedicalBusiness',
        '@id': `${site.meta.siteUrl}/#medicalBusiness`,
        name: `Consultório Dra. ${site.doctor.name} — Pediatria`,
        url: site.meta.siteUrl,
        telephone: '+552732274804',
        priceRange: '$$',
        paymentAccepted: site.insurance.join(', '),
        currenciesAccepted: 'BRL',
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${site.address.street}, ${site.address.complement}`,
          addressLocality: site.address.city,
          addressRegion: site.address.state,
          postalCode: site.address.zip,
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -20.2956,
          longitude: -40.3081,
        },
        areaServed: [
          { '@type': 'City', name: 'Vitória', containedIn: 'Espírito Santo' },
          { '@type': 'City', name: 'Vila Velha', containedIn: 'Espírito Santo' },
        ],
        hasMap: site.address.mapsLink,
        medicalSpecialty: 'Pediatrics',
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.meta.siteUrl}/#faq`,
        mainEntity: site.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <JsonLd />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="font-sans antialiased bg-stone-50 text-stone-800">
        <a href="#main-content" className="skip-link">
          Ir para o conteúdo principal
        </a>
        <Header />
        {children}
        <Footer />
        <MobileActionBar />
        <ConsentBanner />
      </body>
    </html>
  )
}
