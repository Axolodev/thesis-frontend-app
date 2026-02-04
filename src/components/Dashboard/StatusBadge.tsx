'use client';

import { Box, useTheme } from '@mui/material';
import { StarIcon } from 'lucide-react';
import React from 'react';

import { ContentTypography } from '../Basic';

interface StatusBadgeProps {
  level: string;
  stars?: number;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ level, stars = 3 }) => {
  const theme = useTheme();

  return (
    <Box
      display="flex"
      alignItems="center"
      gap={1.25}
      bgcolor="primary.50"
      px={3}
      py={1.5}
      borderRadius={0.75}
      width="fit-content"
    >
      <Box display="flex" gap={0.5} alignItems="center" color="primary.500">
        {Array.from({ length: 3 }).map((_, index) => (
          <StarIcon
            key={index}
            size={20}
            fill={index < stars ? theme.palette.primary.main : 'white'}
            strokeWidth={1}
          />
        ))}
      </Box>
      <ContentTypography
        variant="title2"
        fontWeight={600}
        color="greyscale.black"
      >
        {level}
      </ContentTypography>
    </Box>
  );
};

export default StatusBadge;
