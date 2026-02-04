import Navbar from '@/components/Navigation/Navbar';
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
      <Navbar />
      {children}
    </>
  );
}
