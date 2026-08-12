import { Box, Button } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

export default async function TaskNotFound() {
  const t = await getTranslations('digitalisation.pathDetail');

  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap={2}
      px={{ xs: 3, md: 6 }}
      py={12}
      textAlign="center"
    >
      <TitleTypography variant="h4" fontWeight="bold" color="greyscale.black">
        {t('taskNotFoundTitle')}
      </TitleTypography>
      <ContentTypography variant="body" color="greyscale.700" maxWidth={480}>
        {t('taskNotFoundDescription')}
      </ContentTypography>
      <Button
        component={Link}
        href="/digitalisation/path/level"
        sx={{
          mt: 1,
          px: 2,
          py: 1,
          borderRadius: 0.5,
          border: 1,
          borderColor: 'primary.500',
          color: 'primary.500',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold',
          fontSize: 14,
          textTransform: 'none',
          '&:hover': { bgcolor: 'primary.50' },
        }}
      >
        {t('backToLevel')}
      </Button>
    </Box>
  );
}
