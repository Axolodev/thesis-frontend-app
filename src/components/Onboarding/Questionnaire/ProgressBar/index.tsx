'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';

import PercentageLabel from './PercentageLabel';
import ProgressBar from './ProgressBar';
import ProgressLabel from './ProgressLabel';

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
  const t = useTranslations('onboarding.questionnaire.ui.progressBar');

  return (
    <Box width="100%" display="flex" flexDirection="column" gap={0.75}>
      <Box display="flex" justifyContent="space-between">
        <ProgressLabel>
          {t('progressLabel', { current: currentValue, total: maxValue })}
        </ProgressLabel>
        <PercentageLabel>
          {t('percentageLabel', { percentage: percentageProgress })}
        </PercentageLabel>
      </Box>
      <ProgressBar percentageProgress={percentageProgress} />
    </Box>
  );
};

export default QuestionnaireProgressBar;
