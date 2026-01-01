'use client';

import { Box, Button } from '@mui/material';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '../Basic';
import CardLayout from '../Shared/CardLayout';

interface ShortcutCardProps {
  title: string;
  subtitle: string;
  description: string;
  Icon: LucideIcon;
  buttonText: string;
  href: string;
}

const ShortcutCard: React.FC<ShortcutCardProps> = ({
  title,
  subtitle,
  description,
  Icon,
  buttonText,
  href,
}) => {
  return (
    <CardLayout>
      <Box display="flex" flexDirection="column" gap={3}>
        <Box display="flex" gap={2}>
          <Box
            bgcolor="primary.50"
            color="primary.500"
            borderRadius={50}
            width={40}
            height={40}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Icon size={24} fill="currentColor" stroke="1px" />
          </Box>
          <Box display="flex" flexDirection="column" gap={0.5}>
            <TitleTypography variant="h6" fontSize={20} fontWeight="bold">
              {title}
            </TitleTypography>
            <ContentTypography variant="title2" color="greyscale.600">
              {subtitle}
            </ContentTypography>
          </Box>
        </Box>
        <ContentTypography variant="title2" color="greyscale.800">
          {description}
        </ContentTypography>

        <Button
          variant="contained"
          component={Link}
          href={href}
          size="small"
          sx={{ py: 1.5, fontSize: 16 }}
        >
          {buttonText}
        </Button>
      </Box>
    </CardLayout>
  );
};

export default ShortcutCard;
