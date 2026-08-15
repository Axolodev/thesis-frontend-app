'use client';

import { Box } from '@mui/material';
import { useCallback, useState } from 'react';

import FullNavbar from './FullNavbar';
import Sidebar from './Sidebar';

/**
 * Composes the dashboard's Sidebar + FullNavbar and owns the open/closed
 * state for the mobile sidebar drawer, since the drawer toggle (hamburger
 * button, rendered in FullNavbar) and the drawer itself (Sidebar) are
 * siblings under the server-rendered dashboard layout.
 */
const DashboardShell = ({ children }: React.PropsWithChildren) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenMobile = useCallback(() => setMobileOpen(true), []);
  const handleCloseMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <Box display="flex" width="100%">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={handleCloseMobile} />
      <Box
        display="flex"
        flexDirection={'column'}
        width="100%"
        minHeight={'100vh'}
        minWidth={0}
        bgcolor="greyscale.50"
      >
        <FullNavbar onMenuClick={handleOpenMobile} />
        {children}
      </Box>
    </Box>
  );
};

export default DashboardShell;
