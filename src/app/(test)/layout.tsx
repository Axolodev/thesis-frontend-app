import { redirect } from 'next/navigation';

import { isProduction } from '@/lib';

const Layout = ({ children }: { children: React.ReactNode }) => {
  if (isProduction) {
    redirect('/');
  }

  return <>{children}</>;
};

export default Layout;
