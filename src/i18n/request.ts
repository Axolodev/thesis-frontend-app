import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

import {
  appLocalesType,
  availableLocales,
  defaultLocale,
  localeCookieKey,
} from './config';

export default getRequestConfig(async () => {
  const store = await cookies();
  const localeCookieValue = store.get(localeCookieKey)?.value;

  let locale = localeCookieValue;
  if (!locale || !availableLocales.includes(locale as appLocalesType)) {
    locale = defaultLocale;
  }

  return {
    locale,
    messages: {
      ...(await import(`./content/${locale}.json`)).default,
      errors: { ...(await import(`./content/errors.${locale}.json`)).default },
    },
  };
});
