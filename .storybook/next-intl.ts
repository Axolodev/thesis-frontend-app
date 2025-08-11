import de from '../src/i18n/content/de.json';
import en from '../src/i18n/content/en.json';

const messagesByLocale: Record<string, unknown> = { en, de };

const nextIntl = {
  defaultLocale: 'en',
  messagesByLocale,
};

export default nextIntl;
