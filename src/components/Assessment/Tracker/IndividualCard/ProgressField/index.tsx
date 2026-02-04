'use client';

import { Box, LinearProgress } from '@mui/material';
import { useTranslations } from 'next-intl';

import { ContentTypography } from '@/components/Basic';

export { default as ProgressBarSkeleton } from './Skeleton';

interface ProgressBarProps {
  minValue?: number;
  maxValue?: number;
  currentValue: number;
}

const QuestionnaireProgressBar = ({
  minValue = 0,
  maxValue = 100,
  currentValue,
}: ProgressBarProps) => {
  const clampedProgress = Math.min(Math.max(currentValue, minValue), maxValue);
  const percentageProgress = Math.ceil(
    ((clampedProgress - minValue) / (maxValue - minValue)) * 100,
  );

  const isCompleted = percentageProgress >= 100;
  const t = useTranslations('assessment.tracker');

  return (
    <Box width="100%" display="flex" flexDirection="column" gap={0.75}>
      <Box display="flex" justifyContent="space-between">
        <ContentTypography
          variant="body"
          color="greyscale.500"
          fontSize={12}
          lineHeight={1.666}
        >
          {t('progressLabel', { current: currentValue, total: maxValue })}
        </ContentTypography>
        <ContentTypography
          variant="body"
          fontSize={12}
          lineHeight={1.666}
          fontWeight={isCompleted ? 'bold' : 'normal'}
        >
          {percentageProgress}%
        </ContentTypography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percentageProgress}
        color={isCompleted ? 'success' : 'primary'}
        sx={{
          background: (theme) => theme.palette.grey[300],
          height: (theme) => theme.spacing(1),
          borderRadius: (theme) => theme.spacing(0.5),
        }}
      />
    </Box>
  );
};

export default QuestionnaireProgressBar;
