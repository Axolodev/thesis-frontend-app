'use client';

import { Box } from '@mui/material';
import {
  ChartColumnIncreasingIcon,
  ClockIcon,
  FileTextIcon,
  TrendingUpIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { ContentTypography, TitleTypography } from '../Basic';

interface ImpactItem {
  icon: React.ReactNode;
  text: string;
}

const ImpactCard: React.FC = () => {
  const t = useTranslations('dashboard.impact');

  const impactItems: ImpactItem[] = [
    {
      icon: <ClockIcon size={24} />,
      text: t('timeSaved'),
    },
    {
      icon: <FileTextIcon size={24} />,
      text: t('reducedWork'),
    },
    {
      icon: <TrendingUpIcon size={24} />,
      text: t('improvedResponse'),
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: 1,
        borderColor: 'greyscale.200',
        borderRadius: 1.25,
        overflow: 'hidden',
        boxShadow:
          '0 0 1px 0 rgba(23, 23, 23, 0.02), 0 4px 12px 0 rgba(23, 23, 23, 0.02)',
      }}
    >
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        bgcolor="greyscale.100"
        px={4}
        py={2.5}
        color="primary.400"
      >
        <ChartColumnIncreasingIcon size={20} />
        <Box display="flex" alignItems="baseline" gap={0.5}>
          <TitleTypography variant="title1" fontWeight="bold">
            {t('header')}
          </TitleTypography>
          <ContentTypography variant="body">- {t('period')}</ContentTypography>
        </Box>
      </Box>

      <Box px={4} py={3}>
        <TitleTypography
          variant="h6"
          fontWeight="bold"
          color="greyscale.900"
          mb={2}
        >
          {t('title')}
        </TitleTypography>

        <Box display="flex" flexDirection="column" gap={1.5}>
          {impactItems.map((item) => (
            <Box
              key={item.text}
              display="flex"
              alignItems="center"
              gap={1.25}
              color="greyscale.700"
            >
              {item.icon}
              <ContentTypography variant="title2">
                {item.text}
              </ContentTypography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ImpactCard;
