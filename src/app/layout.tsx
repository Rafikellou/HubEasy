import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/ui';
import { LukeChatbot } from '@/components/LukeChatbot';
import { DESCRIPTION, FOUNDER, LINKEDIN_URL, SITE_NAME, SITE_URL, TAGLINE } from '@/content/site';

const inter = Inter({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-inter', display: 'swap' });
const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
});

const GTM_ID = 'GTM-MLNZQTVV';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Agence IA connectée au CRM`,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  icons: { icon: '/favicon.png' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: SITE_NAME,
    title: `${SITE_NAME} · ${TAGLINE}`,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
  // './' resolves to each page's own URL, so every page is its own canonical.
  alternates: { canonical: './' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

const organization = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organisation`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      description: DESCRIPTION,
      slogan: TAGLINE,
      areaServed: 'FR',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2 rue des Forgettes',
        postalCode: '76000',
        addressLocality: 'Rouen',
        addressCountry: 'FR',
      },
      identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: '83319252900075' },
      founder: { '@id': `${SITE_URL}/#fondateur` },
      sameAs: [LINKEDIN_URL],
      knowsAbout: ['Agents IA', 'CRM', 'HubSpot', 'Salesforce', 'Intégrations', 'Migration de CRM', 'n8n'],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#fondateur`,
      name: FOUNDER.name,
      jobTitle: 'Fondateur de HubEasy',
      worksFor: { '@id': `${SITE_URL}/#organisation` },
      image: `${SITE_URL}${FOUNDER.photo}`,
      url: `${SITE_URL}/a-propos`,
      hasCredential: { '@type': 'EducationalOccupationalCredential', name: FOUNDER.certification },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide scroll-reveal content only when JavaScript will reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <LukeChatbot />
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
