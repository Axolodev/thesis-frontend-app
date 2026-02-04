'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

import { TitleTypography } from '@/components/Basic';
import CardLayout from '@/components/Shared/CardLayout';

import PasswordChangeForm from './PasswordChangeForm';

interface SecurityCardProps {
  onSaveNewPassword?: () => Promise<void>;
}

const SecurityCard: React.FC<SecurityCardProps> = ({}) => {
  const t = useTranslations('settings.security');

  return (
    <CardLayout>
      <Box display="flex" flexDirection="column" gap={3}>
        <TitleTypography variant="h6" component="h2">
          {t('title')}
        </TitleTypography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TitleTypography
            variant="h6"
            component="h3"
            fontWeight="bold"
            fontSize={20}
          >
            {t('password.title')}
          </TitleTypography>
          <PasswordChangeForm />
        </Box>
      </Box>
    </CardLayout>
  );
};

export default SecurityCard;
