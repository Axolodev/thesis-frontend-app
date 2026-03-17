import { Box } from '@mui/material';
import { redirect } from 'next/navigation';
import React from 'react';

import { FullNavbar, Sidebar } from '@/components/Navigation';
import { getAuthSession, hasUserDoneOnboarding } from '@/lib/auth';

const Layout = async ({ children }: React.PropsWithChildren) => {
  const session = await getAuthSession();

  // Redirect users who haven't completed onboarding
  if (!hasUserDoneOnboarding(session)) {
    redirect('/onboarding/welcome');
  }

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
