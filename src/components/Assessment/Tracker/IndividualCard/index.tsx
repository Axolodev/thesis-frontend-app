import { Box, Card, useTheme } from '@mui/material';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import React, { useMemo } from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import ProgressField from './ProgressField';
import StatusIndicator from './StatusIndicator';

export type StatusIndicatorValues =
  | 'not started'
  | 'in progress'
  | 'completed'
  | 'remaining';

interface IndividualCardProps {
  progress: number;
  Icon: LucideIcon;
  remainingCount?: number;
  title: string;
  description: string;
}

const IndividualCard: React.FC<IndividualCardProps> = ({
  progress,
  Icon,
  remainingCount,
  title,
  description,
}) => {
  const isCompleted = useMemo(() => progress >= 100, [progress]);
  const isNotStarted = useMemo(() => progress === 0, [progress]);
  const hasRemaining = useMemo(
    () => remainingCount !== undefined && remainingCount > 0,
    [remainingCount],
  );
  const status: StatusIndicatorValues = useMemo(() => {
    if (isCompleted) return 'completed';
    if (isNotStarted) return 'not started';
    if (hasRemaining) return 'remaining';
    return 'in progress';
  }, [isCompleted, isNotStarted, hasRemaining]);
  const theme = useTheme();
  return (
    <Card
      sx={{
        border: (theme) =>
          `1px solid ${isCompleted ? 'transparent' : theme.palette.grey[100]}`,
        width: '100%',
        padding: (theme) => theme.spacing(3),
        borderRadius: (theme) => theme.spacing(0.75),
        bgcolor: isCompleted ? 'success.50' : 'greyscale.50',
      }}
      variant="outlined"
    >
      <Box display="flex" gap={2} height="100%">
        <Box>
          <Box
            bgcolor={isCompleted ? 'success.100' : 'primary.50'}
            borderRadius={50}
            width="32px"
            height="32px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Icon
              width={20}
              height={20}
              color={
                isCompleted
                  ? theme.palette.success.main
                  : theme.palette.grey[700]
              }
              strokeWidth={1}
            />
          </Box>
        </Box>
        <Box
          display={'flex'}
          flexDirection="column"
          gap={1.5}
          width="100%"
          justifyContent={'space-between'}
        >
          <Box display="flex" flexDirection="column" gap={0.5}>
            <TitleTypography
              variant="title1"
              fontWeight={'bold'}
              color="greyscale.900"
            >
              {title}
            </TitleTypography>
            <ContentTypography variant="body" color="greyscale.600">
              {description}
            </ContentTypography>
          </Box>
          <Box gap={1.5} display="flex" flexDirection="column">
            <Box sx={{ color: isCompleted ? 'success.500' : 'primary.600' }}>
              <ProgressField currentValue={progress} maxValue={100} />
            </Box>
            <Box
              sx={{
                color: isCompleted ? 'success.600' : 'primary.600',
                textDecorationColor: 'transparent',
                ':hover': { textDecorationColor: 'currentColor' },
                transition: 'text-decoration-color 0.15s ease-in-out',
              }}
              component={Link}
              href="/assessment"
            >
              <StatusIndicator
                status={status}
                remainingCount={remainingCount}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Card>
  );
};

export default IndividualCard;
