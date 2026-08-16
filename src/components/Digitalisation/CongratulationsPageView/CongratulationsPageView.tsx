'use client';

import { Box, Button } from '@mui/material';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import CardLayout from '@/components/Shared/CardLayout';

import CelebrationImage from './CelebrationImage';

interface CongratulationsPageViewProps {
  title: string;
  subtitle: string;
  celebrationImageAriaLabel: string;
  youCanNowLabel: string;
  outcomesContent?: React.ReactNode;
  backToPathLabel: string;
  backToPathHref: string;
}

const CongratulationsPageView: React.FC<CongratulationsPageViewProps> = ({
  title,
  subtitle,
  celebrationImageAriaLabel,
  youCanNowLabel,
  outcomesContent,
  backToPathLabel,
  backToPathHref,
}) => {
  return (
    <Box
      component="main"
      display="flex"
      justifyContent="center"
      px={{ xs: 3, md: 6 }}
      py={4}
    >
      <Box width="100%" maxWidth={800}>
        <CardLayout>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            gap={4}
            textAlign="center"
            py={{ xs: 2, sm: 4 }}
          >
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              gap={2}
            >
              <TitleTypography
                variant="h4"
                fontWeight="bold"
                color="greyscale.black"
              >
                {title}
              </TitleTypography>
              <ContentTypography variant="title1" color="greyscale.700">
                {subtitle}
              </ContentTypography>
            </Box>

            <CelebrationImage ariaLabel={celebrationImageAriaLabel} />

            {outcomesContent && (
              <Box
                display="flex"
                flexDirection="column"
                gap={0.5}
                alignItems="flex-start"
                textAlign="left"
                width="100%"
                maxWidth={600}
              >
                <TitleTypography variant="title2" color="greyscale.black">
                  {youCanNowLabel}
                </TitleTypography>
                {outcomesContent}
              </Box>
            )}

            <Button
              variant="contained"
              component={Link}
              href={backToPathHref}
              sx={{ whiteSpace: 'nowrap' }}
            >
              {backToPathLabel}
            </Button>
          </Box>
        </CardLayout>
      </Box>
    </Box>
  );
};

export default CongratulationsPageView;
