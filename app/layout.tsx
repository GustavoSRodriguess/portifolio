import '@fontsource/archivo/latin-400.css'
import '@fontsource/archivo/latin-500.css'
import '@fontsource/archivo/latin-600.css'
import '@fontsource/archivo/latin-700.css'
import '@fontsource/archivo-black/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '../src/styles.css'
import type { ReactNode } from 'react'

const description =
  'Portfólio de Gustavo S. Rodrigues — Engenheiro de Software focado em back-end, segurança e sistemas full-stack.'

export const metadata = {
  title: 'Gustavo S. Rodrigues — Software Engineer',
  description,
  authors: [{ name: 'Gustavo S. Rodrigues' }],
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Gustavo S. Rodrigues — Software Engineer',
    description:
      'Back-end, segurança e sistemas full-stack que transformam problemas complexos em produtos confiáveis.',
    images: ['/og-card.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gustavo S. Rodrigues — Software Engineer',
    description:
      'Back-end, segurança e sistemas full-stack que transformam problemas complexos em produtos confiáveis.',
    images: ['/og-card.svg'],
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Gustavo S. Rodrigues',
  jobTitle: 'Software Engineer',
  email: 'mailto:gs.rodrigueess@gmail.com',
  image: '/avatar.png',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Joinville',
    addressRegion: 'SC',
    addressCountry: 'BR',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'SoftExpert',
  },
  sameAs: [
    'https://github.com/GustavoSRodriguess',
    'https://www.linkedin.com/in/gustavo-schneider-rodrigues/',
  ],
  knowsAbout: [
    'Go',
    'PHP',
    'React',
    'TypeScript',
    'PostgreSQL',
    'Application Security',
    'Artificial Intelligence',
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="theme-color" content="#0b0f10" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
