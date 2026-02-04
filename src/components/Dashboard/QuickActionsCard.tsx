'use client';

import { Box, Button } from '@mui/material';
import { DownloadIcon, RedoIcon, Share2Icon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { TitleTypography } from '../Basic';

interface QuickActionsCardProps {
  onRetakeQuestionnaire?: () => void;
  onDownloadReport?: () => void;
  onShareResults?: () => void;
}

const QuickActionsCard: React.FC<QuickActionsCardProps> = ({
  onRetakeQuestionnaire,
  onDownloadReport,
  onShareResults,
}) => {
  const t = useTranslations('dashboard.quickActions');

  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: 1,
        borderColor: 'greyscale.200',
        borderRadius: 1.25,
        overflow: 'hidden',
        p: 3,
      }}
    >
      <TitleTypography
        variant="h6"
        fontWeight="bold"
        color="greyscale.black"
        mb={2.5}
      >
        {t('title')}
      </TitleTypography>

      <Box display="flex" flexDirection="column" gap={1} maxWidth={308}>
        <Button
          variant="contained"
          fullWidth
          size="small"
          startIcon={<RedoIcon size={16} />}
          onClick={onRetakeQuestionnaire}
        >
          {t('retakeQuestionnaire')}
        </Button>

        <Button
          variant="contained"
          fullWidth
          size="small"
          startIcon={<DownloadIcon size={16} />}
          onClick={onDownloadReport}
          color="neutral"
        >
          {t('downloadReport')}
        </Button>

        <Button
          variant="contained"
          fullWidth
          size="small"
          startIcon={<Share2Icon size={16} />}
          onClick={onShareResults}
          color="neutral"
        >
          {t('shareResults')}
        </Button>
      </Box>
    </Box>
  );
};

export default QuickActionsCard;
