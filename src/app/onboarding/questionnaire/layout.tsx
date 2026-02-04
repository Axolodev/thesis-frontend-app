import { AccountMenu, Navbar } from '@/components/Navigation';
import { generateDefaultPageMetadata } from '@/lib';

export async function generateMetadata() {
  return generateDefaultPageMetadata({
    namespace: 'onboarding.questionnaire.page',
  });
}

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar>
        <AccountMenu />
      </Navbar>
      {children}
    </>
  );
}
