export * from 'next-intl';

export const useTranslations = (namespace = 'namespace') => {
  const defaultReturnFunction = (key = 'key') => {
    return `${namespace}.${key}`;
  };

  const t = Object.assign(defaultReturnFunction, {
    rich: defaultReturnFunction,
  });

  return t;
};

export const useLocale = () => 'en';
