import React from 'react';

import { ContentTypography } from '@/components/Basic';

const ProgressLabel = ({ children }: React.PropsWithChildren) => {
  return (
    <ContentTypography variant="title2" color="greyscale.400">
      {children}
    </ContentTypography>
  );
};

export default ProgressLabel;
