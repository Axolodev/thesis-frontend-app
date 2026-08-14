import { redirect } from 'next/navigation';
import React from 'react';

import { DashboardShell } from '@/components/Navigation';
import { getAuthSession, hasUserDoneOnboarding } from '@/lib/auth';
import { isAuthEnabled } from '@/lib/featureFlags';

const Layout = async ({ children }: React.PropsWithChildren) => {
  const session = await getAuthSession();

  // Redirect users who haven't completed onboarding. Skipped entirely when
  // auth is disabled (see `src/lib/featureFlags.ts`), since there is no
  // session to check in that case.
  if (isAuthEnabled && !hasUserDoneOnboarding(session)) {
    redirect('/onboarding/welcome');
  }

  return <DashboardShell>{children}</DashboardShell>;
};

export default Layout;
