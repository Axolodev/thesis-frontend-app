import { Box, Button } from '@mui/material';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface NotFoundStateProps {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
}

/**
 * Shared "not found" content for the digitalisation `[path]`, `[path]/[level]`,
 * and `[path]/[level]/[task]` dynamic routes, rendered inside each segment's
 * `not-found.tsx` when `notFound()` is thrown.
 *
 * Kept renderable from a Server Component: the CTA wraps the MUI `Button` in
 * `next/link`'s `Link` (rather than passing `component={Link}` as a prop),
 * since passing a Client Component reference as a prop value across the
 * server/client boundary throws ("Functions cannot be passed directly to
 * Client Components").
 */
const NotFoundState: React.FC<NotFoundStateProps> = ({
  title,
  description,
  ctaLabel,
  ctaHref = '/digitalisation',
}) => {
  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap={2}
      px={{ xs: 3, md: 6 }}
      py={12}
      textAlign="center"
    >
      <TitleTypography variant="h4" fontWeight="bold" color="greyscale.black">
        {title}
      </TitleTypography>
      <ContentTypography variant="body" color="greyscale.700" maxWidth={480}>
        {description}
      </ContentTypography>
      <Link href={ctaHref} style={{ textDecoration: 'none' }}>
        <Button
          component="span"
          sx={{
            mt: 1,
            px: 2,
            py: 1,
            borderRadius: 0.5,
            border: 1,
            borderColor: 'primary.500',
            color: 'primary.500',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 'bold',
            fontSize: 14,
            textTransform: 'none',
            '&:hover': { bgcolor: 'primary.50' },
          }}
        >
          {ctaLabel}
        </Button>
      </Link>
    </Box>
  );
};

export default NotFoundState;
