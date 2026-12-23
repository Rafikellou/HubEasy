import { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://www.hubeasy.fr'),
  title: {
    default: 'HubEasy - Agence HubSpot | Intégrateur & Partenaire HubSpot Certifié',
    template: '%s | HubEasy - Agence HubSpot Certifiée'
  },
  description: 'Agence HubSpot certifiée en France. Intégrateur HubSpot expert pour PME/ETI B2B. Partenaire officiel avec expertise intégration, migration et optimisation HubSpot.',
  keywords: [
    'agence HubSpot France',
    'intégrateur HubSpot Paris',
    'expert HubSpot certifié',
    'partenaire HubSpot officiel',
    'consultant HubSpot B2B',
    'agence HubSpot',
    'intégrateur HubSpot', 
    'partenaire HubSpot',
    'intégration HubSpot',
    'migration HubSpot',
    'CRM HubSpot',
    'marketing automation HubSpot',
    'PME',
    'ETI',
    'B2B',
    'certification HubSpot',
    'HubSpot France',
    'expert HubSpot'
  ],
  authors: [{ name: 'HubEasy' }],
  creator: 'HubEasy',
  publisher: 'HubEasy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://www.hubeasy.fr',
    siteName: 'HubEasy',
    title: 'HubEasy - Agence HubSpot France | Intégrateur & Expert HubSpot Certifié',
    description: 'Agence HubSpot certifiée en France. Intégrateur HubSpot expert pour PME/ETI B2B. Partenaire officiel avec expertise intégration, migration et optimisation HubSpot.',
    images: [
      {
        url: '/images/logo-hubeasy.png',
        width: 1200,
        height: 630,
        alt: 'HubEasy - Agence HubSpot Certifiée',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HubEasy - Agence HubSpot France | Intégrateur & Expert HubSpot Certifié',
    description: 'Agence HubSpot certifiée en France. Intégrateur HubSpot expert pour PME/ETI B2B. Partenaire officiel avec expertise intégration, migration et optimisation HubSpot.',
    images: ['/images/logo-hubeasy.png'],
    creator: '@hubeasy',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: 'https://www.hubeasy.fr',
    languages: {
      'fr-FR': 'https://www.hubeasy.fr/fr',
      'en-US': 'https://www.hubeasy.fr/en',
    },
  },
}

export function generatePageMetadata({
  title,
  description,
  keywords = [],
  canonical,
  openGraph,
  twitter,
  locale = 'fr'
}: {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  openGraph?: Partial<Metadata['openGraph']>
  twitter?: Partial<Metadata['twitter']>
  locale?: string
}): Metadata {
  // Construire l'URL canonique complète
  const fullCanonical = canonical 
    ? (canonical.startsWith('http') ? canonical : `https://www.hubeasy.fr/${locale}${canonical.startsWith('/') ? canonical : '/' + canonical}`)
    : `https://www.hubeasy.fr/${locale}`;

  return {
    ...defaultMetadata,
    title,
    description,
    keywords: [...(Array.isArray(defaultMetadata.keywords) ? defaultMetadata.keywords : [defaultMetadata.keywords!]), ...keywords],
    openGraph: {
      ...defaultMetadata.openGraph,
      title,
      description,
      url: fullCanonical,
      ...openGraph,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title,
      description,
      ...twitter,
    },
    alternates: {
      canonical: fullCanonical,
      languages: {
        'fr-FR': fullCanonical.replace(`/${locale}/`, '/fr/'),
        'en-US': fullCanonical.replace(`/${locale}/`, '/en/'),
      },
    },
  }
}

