'use client';

import { Box } from '@mui/material';
import { setCookie } from 'cookies-next';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import React from 'react';

import { TitleTypography } from '@/components/Basic';
import { appLocalesType, localeCookieKey } from '@/i18n/config';

import LanguageSwitcher from './LanguageSwitcher';

const LanguageRegionSection: React.FC = () => {
  const t = useTranslations('settings.preferences.languageAndRegion');
  const router = useRouter();
  const handleLanguageChange = (language: appLocalesType) => {
    setCookie(localeCookieKey, language);
    router.refresh();
  };

  return (
    <Box gap={2} display="flex" flexDirection="column">
      <TitleTypography
        variant="h6"
        component="h3"
        fontWeight="bold"
        fontSize={20}
      >
        {t('title')}
      </TitleTypography>
      <Box
        display="grid"
        sx={{
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr 1fr',
          },
          gridTemplateAreas: {
            xs: `
          "languageSwitcher"
          "regionSelector"
        `,
            md: `
          "languageSwitcher regionSelector"
        `,
          },
          gap: 3,
        }}
      >
        <Box sx={{ gridArea: 'languageSwitcher' }}>
          <LanguageSwitcher onLanguageChange={handleLanguageChange} />
        </Box>
        <Box sx={{ gridArea: 'regionSelector' }}>
          {/* Intentionally left empty: reserved for future timezone/region selector. */}
        </Box>
      </Box>
    </Box>
  );
};

export default LanguageRegionSection;
