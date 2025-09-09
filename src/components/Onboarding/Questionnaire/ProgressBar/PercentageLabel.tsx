import React from 'react';

import { ContentTypography } from '@/components/Basic';

const PercentageLabel = ({ children }: React.PropsWithChildren) => {
  return (
    <ContentTypography variant="title2" color="primary.500">
      {children}
    </ContentTypography>
  );
};

export default PercentageLabel;
