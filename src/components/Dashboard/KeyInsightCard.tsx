'use client';

import { Box, Button, Divider } from '@mui/material';
import { SearchIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '../Basic';

interface KeyInsightCardProps {
  title: string;
  description: React.ReactNode;
  primaryAction: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
}

const KeyInsightCard: React.FC<KeyInsightCardProps> = ({
  title,
  description,
  primaryAction,
  secondaryAction,
}) => {
  const t = useTranslations('dashboard.keyInsight');

  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: 1,
        borderColor: 'greyscale.200',
        borderRadius: 1.25,
        boxShadow:
          '0 0 1px 0 rgba(23, 23, 23, 0.02), 0 4px 12px 0 rgba(23, 23, 23, 0.02)',
      }}
    >
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        bgcolor="greyscale.100"
        px={4}
        py={2.5}
      >
        <Box color="primary.500" display="flex" alignItems="center">
          <SearchIcon size={20} />
        </Box>
        <TitleTypography variant="title1" fontWeight="bold" color="primary.400">
          {t('header')}
        </TitleTypography>
      </Box>

      <Box px={4} py={3}>
        <TitleTypography
          variant="h6"
          fontWeight="bold"
          color="greyscale.900"
          mb={1.5}
        >
          {title}
        </TitleTypography>
        <ContentTypography
          variant="title2"
          color="greyscale.700"
          lineHeight={1.5}
        >
          {description}
        </ContentTypography>
      </Box>

      <Box px={4}>
        <Divider />
      </Box>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        px={4}
        py={1.5}
      >
        <Button
          component={Link}
          href={primaryAction.href}
          sx={{
            color: 'primary.500',
            fontWeight: 'bold',
            fontSize: 16,
            textTransform: 'none',
            px: 2,
            py: 1,
          }}
        >
          {primaryAction.label}
        </Button>
        {secondaryAction && (
          <Button
            component={Link}
            href={secondaryAction.href}
            sx={{
              color: 'greyscale.700',
              fontWeight: 'bold',
              fontSize: 16,
              textTransform: 'none',
              px: 1,
              py: 1,
            }}
          >
            {secondaryAction.label}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default KeyInsightCard;
