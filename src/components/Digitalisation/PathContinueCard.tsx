'use client';

import { Box, Button } from '@mui/material';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface PathContinueCardProps {
  statusLabel: string;
  lastSessionLabel: string;
  lastFinishedTask: string;
  ctaLabel: string;
  ctaHref?: string;
}

const PathContinueCard: React.FC<PathContinueCardProps> = ({
  statusLabel,
  lastSessionLabel,
  lastFinishedTask,
  ctaLabel,
  ctaHref = '#',
}) => {
  return (
    <Box
      bgcolor="white"
      border={1}
      borderColor="greyscale.100"
      borderRadius={1.5}
      p={4}
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      gap={4}
      width="100%"
      boxShadow="0 0 1px 0 rgba(23, 23, 23, 0.02), 0 4px 12px 0 rgba(23, 23, 23, 0.02)"
    >
      <Box display="flex" flexDirection="column" gap={0.5}>
        <TitleTypography
          variant="title1"
          fontWeight="bold"
          color="greyscale.black"
        >
          {statusLabel}
        </TitleTypography>
        <Box display="flex" gap={0.5}>
          <ContentTypography variant="title1" color="greyscale.700">
            {lastSessionLabel}{' '}
            <Link href={ctaHref}>
              <ContentTypography
                variant="title1"
                color="greyscale.700"
                sx={{ textDecoration: 'underline' }}
                component="span"
              >
                {lastFinishedTask}
              </ContentTypography>
            </Link>
          </ContentTypography>
        </Box>
      </Box>
      <Button
        variant="contained"
        component={Link}
        href={ctaHref}
        sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
      >
        {ctaLabel}
      </Button>
    </Box>
  );
};

export default PathContinueCard;
