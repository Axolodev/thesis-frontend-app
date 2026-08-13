import { getTranslations } from 'next-intl/server';
import React from 'react';

import { NotFoundState } from '@/components/Digitalisation';

export default async function PathNotFound() {
  const t = await getTranslations('digitalisation.pathDetail');

  return (
    <NotFoundState
      title={t('pathNotFoundTitle')}
      description={t('pathNotFoundDescription')}
      ctaLabel={t('backToDigitalisation')}
    />
  );
}
