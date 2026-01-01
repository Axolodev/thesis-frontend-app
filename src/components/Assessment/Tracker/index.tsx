'use client';

import { Box, LinearProgress } from '@mui/material';
import {
  BoxIcon,
  ChartColumnIcon,
  ClipboardListIcon,
  HandshakeIcon,
  InfoIcon,
  ReceiptTextIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useMemo } from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import CardLayout from '../../Shared/CardLayout';
import IndividualCard from './IndividualCard';

const cardsProps = [
  {
    icon: BoxIcon,
    stringPath: 'planning',
    remainingCount: 0,
    progress: 100,
  },
  {
    icon: InfoIcon,
    stringPath: 'information',
    remainingCount: 1,
    progress: 80,
  },
  {
    icon: ClipboardListIcon,
    stringPath: 'execution',
    remainingCount: 0,
    progress: 70,
  },
  {
    icon: ChartColumnIcon,
    stringPath: 'controlling',
    remainingCount: 0,
    progress: 80,
  },
  {
    icon: ReceiptTextIcon,
    stringPath: 'billing',
    remainingCount: 0,
    progress: 70,
  },
  {
    icon: HandshakeIcon,
    stringPath: 'aftercare',
    remainingCount: 0,
    progress: 0,
  },
];

const Tracker: React.FC = () => {
  const t = useTranslations('assessment.tracker');
  const t_phases = useTranslations('phases');

  const averageProgress = useMemo(
    () =>
      cardsProps.reduce((acc, card) => acc + card.progress, 0) /
      cardsProps.length,
    [],
  );
  return (
    <CardLayout>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        gap={2}
      >
        <Box display="flex" flexDirection="column" gap={1}>
          <TitleTypography variant="h5" fontWeight="bold">
            {t('title')}
          </TitleTypography>
          <ContentTypography variant="title1" color="greyscale.700">
            {t('subtitle')}
          </ContentTypography>
        </Box>
        <Box display="flex" flexDirection={'column'}>
          <TitleTypography
            variant="h4"
            color="primary.500"
            align="right"
            component="span"
            fontWeight={'bold'}
          >
            {Math.ceil(averageProgress)}%
          </TitleTypography>
          <TitleTypography variant="body" align="right">
            {t('overallProgress')}
          </TitleTypography>
        </Box>
      </Box>
      <Box mb={1}>
        <LinearProgress
          variant="determinate"
          value={averageProgress}
          color={'primary'}
          sx={{
            background: (theme) => theme.palette.grey[300],
            height: (theme) => theme.spacing(1),
            borderRadius: (theme) => theme.spacing(0.5),
          }}
        />
      </Box>
      <Box
        display="grid"
        gap={2}
        sx={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}
      >
        {cardsProps.map((card) => (
          <IndividualCard
            key={card.stringPath}
            progress={card.progress}
            Icon={card.icon}
            remainingCount={card.remainingCount}
            title={t_phases(`${card.stringPath}.title`)}
            description={t_phases(`${card.stringPath}.shortDescription`)}
          />
        ))}
      </Box>
    </CardLayout>
  );
};

export default Tracker;
