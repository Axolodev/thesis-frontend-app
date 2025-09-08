import { generateDefaultPageMetadata } from '@/lib';

export async function generateMetadata() {
  return generateDefaultPageMetadata({
    namespace: 'onboarding.welcome.page',
  });
}

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
