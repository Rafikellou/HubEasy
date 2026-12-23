import {getRequestConfig} from 'next-intl/server';
import {locales, defaultLocale, type Locale} from '../src/i18n/config';

export default getRequestConfig(async ({requestLocale, locale}) => {
  // next-intl 4: the [locale] segment arrives via requestLocale (set by the middleware);
  // `locale` is only set when a caller passes one explicitly, e.g. getMessages({locale}).
  const candidate = locale ?? (await requestLocale);
  const isSupported = !!candidate && (locales as readonly string[]).includes(candidate);
  const resolvedLocale: Locale = (isSupported ? candidate : defaultLocale) as Locale;

  return {
    locale: resolvedLocale,
    messages: (await import(`../src/messages/${resolvedLocale}.json`)).default
  };
});
