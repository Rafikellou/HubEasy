import {ReactNode} from 'react';
import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {locales} from '@/i18n/config';
import Header from '@/components/navigation/Header';
import Footer from '@/components/Footer';

export default async function LocaleLayout({children, params}: {children: ReactNode; params: { locale: string }} ) {
  const { locale } = params;
  // Unknown first segments (e.g. /hubeasy-ai without /fr) must 404, not render the home page.
  if (!(locales as readonly string[]).includes(locale)) notFound();
  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <Header />
      <main className="pt-16">{children}</main>
      <Footer />
    </NextIntlClientProvider>
  );
}

// The English version is being retired (most of its articles are in French anyway):
// keep it reachable but out of search results.
export function generateMetadata({params}: {params: {locale: string}}): Metadata {
  return params.locale === 'en' ? {robots: {index: false, follow: true}} : {};
}

export function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}
