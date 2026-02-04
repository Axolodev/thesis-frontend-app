import { Box } from '@mui/material';
import { getLocale, getTranslations } from 'next-intl/server';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import DeleteAccountCard from '@/components/Settings/DeleteAccountCard';
import PreferencesCard from '@/components/Settings/Preferences';
import ProfileInfoCard from '@/components/Settings/ProfileInfo';
import SecurityCard from '@/components/Settings/SecurityCard';

const Settings: React.FC = async () => {
  const locale = await getLocale();
  const t = await getTranslations({
    locale,
    namespace: 'settings',
  });

  return (
    <Box
      p={{
        xs: 3,
        md: 6,
      }}
      display="flex"
      flexDirection="column"
      gap={5}
      maxWidth={808}
    >
      <Box gap={1}>
        <TitleTypography variant="h4" fontWeight="bold" component="h1">
          {t('title')}
        </TitleTypography>
        <ContentTypography variant="title1" component="p" color="greyscale.700">
          {t('description')}
        </ContentTypography>
      </Box>
      <Box gap={6} display="flex" flexDirection="column">
        <ProfileInfoCard />
        <PreferencesCard />
        <SecurityCard />
        <DeleteAccountCard />
      </Box>
    </Box>
  );
};

export default Settings;
