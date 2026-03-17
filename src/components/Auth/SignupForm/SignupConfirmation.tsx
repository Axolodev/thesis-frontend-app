'use client';

import { Box, Button } from '@mui/material';
import { MailCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import NextLink from 'next/link';

import { AuthLayout, LeftPanelTitle } from '@/components/Auth';
import { ContentTypography, TitleTypography } from '@/components/Basic';

interface SignupConfirmationProps {
  email: string;
}

const SignupConfirmation = ({ email }: SignupConfirmationProps) => {
  const t = useTranslations('auth');

  return (
    <AuthLayout>
      <AuthLayout.LeftPanel>
        <LeftPanelTitle lines={t('signup.leftPanelTitle').split('[br]')} />
      </AuthLayout.LeftPanel>

      <AuthLayout.RightPanel>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          textAlign="center"
          width="100%"
          gap={2}
        >
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            bgcolor="primary.50"
            borderRadius="50%"
            width={72}
            height={72}
          >
            <MailCheck
              size={36}
              color="var(--mui-palette-primary-500, #2563eb)"
            />
          </Box>

          <TitleTypography
            variant="h4"
            fontWeight="bold"
            color="greyscale.black"
          >
            {t('signup.confirmation.title')}
          </TitleTypography>

          <ContentTypography variant="title1" color="greyscale.600">
            {t('signup.confirmation.description', { email })}
          </ContentTypography>

          <ContentTypography variant="body" color="greyscale.500">
            {t('signup.confirmation.hint')}
          </ContentTypography>
        </Box>

        <Button
          component={NextLink}
          href="/login"
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          sx={{
            mt: 2,
            height: 48,
            borderRadius: 1,
            textTransform: 'none',
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          {t('signup.confirmation.goToLogin')}
        </Button>
      </AuthLayout.RightPanel>
    </AuthLayout>
  );
};

export default SignupConfirmation;
