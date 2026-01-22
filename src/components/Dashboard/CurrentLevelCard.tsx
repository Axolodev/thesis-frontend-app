'use client';

import { Box, Button, LinearProgress } from '@mui/material';
import { AwardIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '../Basic';
import CardLayout from '../Shared/CardLayout';

export type UserApprenticeshipLevels = 'beginner' | 'intermediate' | 'master';

interface CurrentLevelCardProps {
  currentLevel: UserApprenticeshipLevels;
  progressToMaster?: number;
}

const CurrentLevelCard: React.FC<CurrentLevelCardProps> = ({
  currentLevel,
  progressToMaster = 45,
}) => {
  const t = useTranslations('dashboard.currentLevel');
  const t_ui = useTranslations('ui.userLevels');

  return (
    <CardLayout>
      <Box display="flex" gap={2.5}>
        {/* Badge Icon */}
        <Box
          display="flex"
          alignItems="center"
          borderRadius={2}
          flexDirection="column"
          gap={0.75}
        >
          <Box flexShrink={0} width={104} height={104}>
            <AwardIcon size={104} strokeWidth={1} />
          </Box>
          <TitleTypography
            variant="title1"
            fontWeight="bold"
            color="primary.500"
          >
            {t_ui(currentLevel)}
          </TitleTypography>
        </Box>

        {/* Title and Description */}
        <Box display="flex" flexDirection="column" gap={1.5} pt={1}>
          <TitleTypography variant="h6" fontWeight="bold" color="greyscale.800">
            {t('title')}
          </TitleTypography>
          <ContentTypography variant="body" color="greyscale.500">
            {t('description')}
          </ContentTypography>
        </Box>
      </Box>

      <Box display="flex" flexDirection="column" gap={1.5}>
        <Box
          bgcolor="greyscale.50"
          border={1}
          borderColor="greyscale.100"
          borderRadius={1}
          p={2}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={0.75}
          >
            <ContentTypography variant="body" color="greyscale.600">
              {t('progressLabel')}
            </ContentTypography>
            <ContentTypography variant="body" color="primary.500">
              {progressToMaster}%
            </ContentTypography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progressToMaster}
            sx={{
              height: 8,
              borderRadius: 1,
              bgcolor: 'greyscale.300',
              '& .MuiLinearProgress-bar': {
                bgcolor: 'primary.500',
                borderRadius: 1,
              },
            }}
          />
        </Box>
        <ContentTypography
          variant="caption"
          color="greyscale.500"
          fontSize={12}
        >
          {t('levelDescription')}
        </ContentTypography>
      </Box>

      {/* CTA Button */}
      <Button
        variant="outlined"
        component={Link}
        href="/assessment"
        fullWidth
        sx={{
          py: 1.5,
          borderColor: 'primary.500',
          color: 'primary.500',
          fontWeight: 'bold',
          fontSize: 16,
          '&:hover': {
            borderColor: 'primary.600',
            bgcolor: 'primary.50',
          },
        }}
      >
        {t('ctaButton')}
      </Button>
    </CardLayout>
  );
};

export default CurrentLevelCard;
