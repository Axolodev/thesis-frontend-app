import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

import { defaultLocale, localeCookieKey } from './config';

export default getRequestConfig(async () => {
  const store = await cookies();
  const locale = store.get(localeCookieKey)?.value || defaultLocale;

  return {
    locale,
    messages: (await import(`./content/${locale}.json`)).default,
  };
});
