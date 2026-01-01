'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

import TextField from '@/components/Input/TextField';

const UserData: React.FC = () => {
  const t = useTranslations('settings.profile');

  return (
    <Box
      display="grid"
      sx={{
        gridTemplateColumns: {
          xs: '1fr',
          md: '1fr 1fr',
        },
        gridTemplateAreas: {
          xs: `
            "firstName"
            "lastName"
            "email"
            "phoneNumber"
            "businessName"
            "industry"
          `,
          md: `
            "firstName lastName"
            "email phoneNumber"
            "businessName industry"
          `,
        },
        gap: 3,
      }}
    >
      <Box sx={{ gridArea: 'firstName' }}>
        <TextField label={t('firstName')} id="first-name" />
      </Box>
      <Box sx={{ gridArea: 'lastName' }}>
        <TextField label={t('lastName')} id="last-name" />
      </Box>
      <Box sx={{ gridArea: 'email' }}>
        <TextField label={t('email')} id="email" />
      </Box>
      <Box sx={{ gridArea: 'phoneNumber' }}>
        <TextField label={t('phoneNumber')} id="phone-number" />
      </Box>
      <Box sx={{ gridArea: 'businessName' }}>
        <TextField label={t('businessName')} id="business-name" />
      </Box>
      <Box sx={{ gridArea: 'industry' }}>
        <TextField label={t('industry')} id="industry" />
      </Box>
    </Box>
  );
};

export default UserData;
