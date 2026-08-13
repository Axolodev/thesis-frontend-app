import { getTranslations } from 'next-intl/server';
import React from 'react';

import { NotFoundState } from '@/components/Digitalisation';

export default async function LevelNotFound() {
  const t = await getTranslations('digitalisation.pathDetail');

  return (
    <NotFoundState
      title={t('levelNotFoundTitle')}
      description={t('levelNotFoundDescription')}
      ctaLabel={t('backToDigitalisation')}
    />
  );
}
