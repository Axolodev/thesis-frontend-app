import { Box } from '@mui/material';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface DigitalisationBannerProps {
  title: string;
  description: string;
}

const DigitalisationBanner: React.FC<DigitalisationBannerProps> = ({
  title,
  description,
}) => {
  return (
    <Box
      bgcolor="primary.700"
      px={{ xs: 3, md: 6 }}
      py={6}
      display="flex"
      flexDirection="column"
      gap={1.5}
    >
      <TitleTypography variant="h2" color="primary.50">
        {title}
      </TitleTypography>
      <ContentTypography variant="title1" color="primary.50">
        {description}
      </ContentTypography>
    </Box>
  );
};

export default DigitalisationBanner;
