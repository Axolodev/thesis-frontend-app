import { isDevelopment } from '@/lib';

export type appLocalesType = 'en' | 'de';
export const availableLocales: appLocalesType[] = ['en', 'de'];
export const defaultLocale: appLocalesType = isDevelopment ? 'en' : 'de';
export const fullLanguages: Record<
  appLocalesType,
  {
    name: string;
    flag: string;
  }
> = {
  en: { name: 'English', flag: '🇬🇧' },
  de: { name: 'Deutsch', flag: '🇩🇪' },
};
export const localeCookieKey = 'patch_app_locale';
