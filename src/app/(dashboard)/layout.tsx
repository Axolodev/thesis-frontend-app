import { Box } from '@mui/material';
import React from 'react';

import { FullNavbar, Sidebar } from '@/components/Navigation';

const Layout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <Box display="flex" width="100%">
      <Sidebar />
      <Box
        display="flex"
        flexDirection={'column'}
        width="100%"
        bgcolor="greyscale.50"
      >
        <FullNavbar />
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
