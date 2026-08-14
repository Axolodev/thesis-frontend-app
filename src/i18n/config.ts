import { isDevelopment } from '@/lib/environments';

export type appLocalesType = 'en' | 'de';
export const availableLocales: appLocalesType[] = ['en', 'de'];
export const defaultLocale: appLocalesType = isDevelopment ? 'en' : 'de';
export const fullLanguages: Record<
  appLocalesType,
  {
    name: string;
    flag: string;
    /** Short code shown in the quick language selector, e.g. "EN" / "DE". */
    shortCode: string;
    /** Path (under /public) to the circular flag icon used in the quick language selector. */
    iconSrc: string;
  }
> = {
  en: {
    name: 'English',
    flag: '🇬🇧',
    shortCode: 'EN',
    iconSrc: '/flags/gb.svg',
  },
  de: {
    name: 'Deutsch',
    flag: '🇩🇪',
    shortCode: 'DE',
    iconSrc: '/flags/de.svg',
  },
};
export const localeCookieKey = 'patch_app_locale';
