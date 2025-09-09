import { getLocale, getTranslations } from 'next-intl/server';

export async function generateDefaultPageMetadata({
  namespace,
}: {
  namespace: string;
}) {
  const locale = await getLocale();
  const t = await getTranslations({
    locale,
  });

  if (!t.has(namespace)) {
    return {};
  }

  const t_withNamespace = await getTranslations({
    locale,
    namespace,
  });

  return {
    title: t_withNamespace.has('title') ? t_withNamespace('title') : undefined,
  };
}
