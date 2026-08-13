import { getTranslations } from 'next-intl/server';
import React from 'react';

import { NotFoundState } from '@/components/Digitalisation';

export default async function TaskNotFound() {
  const t = await getTranslations('digitalisation.pathDetail');

  return (
    <NotFoundState
      title={t('taskNotFoundTitle')}
      description={t('taskNotFoundDescription')}
      ctaLabel={t('backToDigitalisation')}
    />
  );
}
