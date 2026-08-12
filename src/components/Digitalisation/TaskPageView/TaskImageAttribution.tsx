import { Box } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { ContentTypography } from '@/components/Basic';

interface TaskImageAttributionProps {
  src: string;
  width: number;
  height: number;
  attributionLabel: string;
  attributionText: string;
  sourceUrl: string;
}

const TaskImageAttribution: React.FC<TaskImageAttributionProps> = ({
  src,
  width,
  height,
  attributionLabel,
  attributionText,
  sourceUrl,
}) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={1}
      width="100%"
      maxWidth={497}
    >
      <Image
        src={src}
        alt={attributionText}
        width={width}
        height={height}
        style={{ width: '100%', height: 'auto', borderRadius: 4 }}
      />
      <ContentTypography variant="body" color="greyscale.700">
        <ContentTypography
          component="span"
          variant="body"
          fontWeight="bold"
          color="greyscale.700"
        >
          {attributionLabel}
        </ContentTypography>{' '}
        {attributionText}{' '}
        <Link
          href={sourceUrl}
          style={{ textDecoration: 'underline', color: 'inherit' }}
        >
          {sourceUrl}
        </Link>
      </ContentTypography>
    </Box>
  );
};

export default TaskImageAttribution;
