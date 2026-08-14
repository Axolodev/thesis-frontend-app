'use client';

import { Box, Button, LinearProgress } from '@mui/material';
import { CircleCheck, Clock5, Goal } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import { landingCardIcons } from '@/lib/digitalisation/icons';

export type CourseCardStatus = 'inProgress' | 'notStarted' | 'completed';

const captionIconByStatus: Record<CourseCardStatus, typeof Clock5> = {
  inProgress: Clock5,
  notStarted: Goal,
  completed: CircleCheck,
};

interface CourseCardProps {
  icon: string;
  title: string;
  description: string;
  progress?: number;
  status: CourseCardStatus;
  ctaLabel: string;
  ctaHref?: string;
  captionLabel: string;
  progressLabel?: string;
}

const CourseCard: React.FC<CourseCardProps> = ({
  icon,
  title,
  description,
  progress,
  status,
  ctaLabel,
  ctaHref = '#',
  captionLabel,
  progressLabel = 'Progress',
}) => {
  const isCompleted = status === 'completed';
  const Icon = landingCardIcons[icon];
  const CaptionIcon = captionIconByStatus[status];

  return (
    <Box
      display="flex"
      gap={2}
      alignItems="flex-start"
      justifyContent="center"
      p={3}
      width={{ xs: '100%', sm: 348 }}
      flexShrink={0}
      border={1}
      borderColor="greyscale.100"
      borderRadius={'6px'}
      bgcolor={isCompleted ? 'success.50' : 'white'}
      boxShadow="0 4px 6px 0 rgba(23, 23, 23, 0.01)"
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexShrink={0}
        width={32}
        height={32}
        borderRadius={32}
        bgcolor={isCompleted ? 'success.100' : 'primary.50'}
        color={isCompleted ? 'success.700' : 'primary.500'}
      >
        <Icon size={20} strokeWidth={2} />
      </Box>

      <Box
        display="flex"
        flexDirection="column"
        gap={1.25}
        flex={1}
        minWidth={0}
      >
        <Box display="flex" flexDirection="column" gap={0.5}>
          <TitleTypography
            variant="title1"
            fontWeight="bold"
            color="greyscale.900"
          >
            {title}
          </TitleTypography>
          <ContentTypography variant="body" color="greyscale.600">
            {description}
          </ContentTypography>
        </Box>

        <Box display="flex" flexDirection="column" gap={1.75}>
          {progress !== undefined && (
            <Box display="flex" flexDirection="column" gap={0.75}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <ContentTypography
                  variant="caption"
                  fontSize={12}
                  color="greyscale.500"
                >
                  {progressLabel}
                </ContentTypography>
                <ContentTypography
                  variant="caption"
                  fontSize={12}
                  fontWeight={isCompleted ? 'bold' : 'normal'}
                  color={isCompleted ? 'success.500' : 'primary.500'}
                >
                  {progress}%
                </ContentTypography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 8,
                  borderRadius: 1,
                  bgcolor: 'greyscale.300',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: isCompleted ? 'success.500' : 'primary.500',
                    borderRadius: 1,
                  },
                }}
              />
            </Box>
          )}

          <Box display="flex" flexDirection="column" gap={1}>
            <Button
              variant="outlined"
              component={Link}
              href={ctaHref}
              fullWidth
              sx={{
                py: 1,
                px: 2,
                borderWidth: isCompleted ? 2 : 1,
                borderColor: isCompleted ? 'success.600' : 'primary.500',
                color: isCompleted ? 'success.600' : 'primary.500',
                fontSize: 14,
                '&:hover': {
                  borderWidth: isCompleted ? 2 : 1,
                  borderColor: isCompleted ? 'success.600' : 'primary.600',
                  bgcolor: isCompleted ? 'success.100' : 'primary.50',
                },
              }}
            >
              {ctaLabel}
            </Button>
            <Box display="flex" gap={1} alignItems="center">
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
                color={isCompleted ? 'success.700' : 'greyscale.500'}
              >
                <CaptionIcon size={20} strokeWidth={isCompleted ? 2 : 1.5} />
              </Box>
              <ContentTypography
                variant="caption"
                fontSize={12}
                fontWeight={isCompleted ? 'bold' : 'normal'}
                color={isCompleted ? 'success.700' : 'greyscale.500'}
              >
                {captionLabel}
              </ContentTypography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default CourseCard;
