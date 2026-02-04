import { Box } from '@mui/material';
import { CircleCheck, CirclePause, CirclePlay, Clock4 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { ContentTypography } from '@/components/Basic';

import { StatusIndicatorValues } from '.';

interface StatusIndicatorProps {
  status: StatusIndicatorValues;
  remainingCount?: number;
}

const statusLabels: Record<StatusIndicatorValues, string> = {
  'not started': 'not started',
  'in progress': 'in progress',
  completed: 'completed',
  remaining: 'remaining',
};

const iconMap: Record<StatusIndicatorValues, React.ReactNode> = {
  'not started': <CirclePause width={20} height={20} color="currentColor" />,
  'in progress': <CirclePlay width={20} height={20} color="currentColor" />,
  completed: (
    <CircleCheck fill="currentColor" width={20} height={20} color="white" />
  ),
  remaining: <Clock4 width={20} height={20} color="currentColor" />,
};

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  remainingCount = 0,
}) => {
  const t = useTranslations('assessment.tracker.statusValues');

  return (
    <Box display="flex" alignItems="center" gap={1}>
      {iconMap[status]}
      <ContentTypography variant="body" color="currentColor">
        {t(statusLabels[status], { count: remainingCount })}
      </ContentTypography>
    </Box>
  );
};

export default StatusIndicator;
