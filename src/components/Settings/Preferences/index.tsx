import { useTranslations } from 'next-intl';
import React from 'react';

import { TitleTypography } from '@/components/Basic';
import CardLayout from '@/components/Shared/CardLayout';

import LanguageRegionSection from './LanguageRegion';

const PreferencesCard: React.FC = ({}) => {
  const t = useTranslations('settings.preferences');

  return (
    <CardLayout>
      <TitleTypography variant="h6" component="h2">
        {t('title')}
      </TitleTypography>
      <LanguageRegionSection />
    </CardLayout>
  );
};

export default PreferencesCard;
