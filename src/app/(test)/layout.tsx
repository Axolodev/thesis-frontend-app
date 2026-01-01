import { redirect } from 'next/navigation';

import { isProduction } from '@/lib';

const Layout = ({ children }: { children: React.ReactNode }) => {
  if (isProduction) {
    // TODO: Enable this in production once everything else is ready
    // redirect('/');
  }

  return <>{children}</>;
};

export default Layout;
