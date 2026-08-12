import { Box } from '@mui/material';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface TierSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

const TierSection: React.FC<TierSectionProps> = ({
  title,
  description,
  children,
}) => {
  return (
    <Box
      bgcolor="white"
      border={1}
      borderColor="greyscale.100"
      borderRadius={1.5}
      p={4}
      display="flex"
      flexDirection="column"
      gap={3}
      width="100%"
      boxShadow="0 0 1px 0 rgba(23, 23, 23, 0.02), 0 4px 12px 0 rgba(23, 23, 23, 0.02)"
    >
      <Box display="flex" flexDirection="column" gap={0.5}>
        <TitleTypography
          variant="title1"
          fontWeight="bold"
          color="greyscale.black"
        >
          {title}
        </TitleTypography>
        {description && (
          <ContentTypography variant="title1" color="greyscale.700">
            {description}
          </ContentTypography>
        )}
      </Box>
      <Box display="flex" flexDirection="column" gap={1.5} width="100%">
        {children}
      </Box>
    </Box>
  );
};

export default TierSection;
