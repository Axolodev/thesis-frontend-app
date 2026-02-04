import { Box } from '@mui/material';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface LayoutProps extends React.PropsWithChildren {
  title: string;
  subtitle: string;
  layoutProps?: React.ComponentProps<typeof Box>;
}

const Layout: React.FC<LayoutProps> = ({
  subtitle,
  title,
  children,
  layoutProps,
}) => {
  return (
    <Box
      maxWidth={1200}
      px={2}
      mx="auto"
      py={10}
      display="flex"
      flexDirection="column"
      alignItems="center"
      rowGap={8}
      component="section"
      {...layoutProps}
    >
      <Box flexDirection="column" gap={8} display="flex" alignItems="center">
        <Box
          flexDirection="column"
          maxWidth={520}
          mx="auto"
          textAlign="center"
          gap={3}
          display="flex"
        >
          <TitleTypography variant="h3" fontWeight={700} component="h2">
            {title}
          </TitleTypography>
          <ContentTypography
            color="greyscale.700"
            variant="title1"
            component="p"
          >
            {subtitle}
          </ContentTypography>
        </Box>
      </Box>
      {children}
    </Box>
  );
};

export default Layout;
